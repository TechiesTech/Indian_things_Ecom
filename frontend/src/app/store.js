import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_USER_PROFILE } from '../features/user/products/products';
import { getCurrentUser } from '../features/auth/auth.api';
const CartContext = createContext(undefined);
const AUTH_HINT_KEY = 'it_auth_hint';

const userStorageKey = (section, userId) => `it_${section}_${userId}`;
const readStoredValue = (key, fallback) => {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    }
    catch (error) {
        console.error(error);
        return fallback;
    }
};

const migrateLegacyAccountData = (userId, user) => {
    try {
        const legacyProfile = readStoredValue('it_user_profile', null);
        if (!legacyProfile) {
            return;
        }
        const normalizeMobile = (value) => {
            const digits = String(value || '').replace(/\D/g, '');
            return digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
        };
        const emailMatches = legacyProfile.email && user.email
            && legacyProfile.email.trim().toLowerCase() === user.email.trim().toLowerCase();
        const mobileMatches = legacyProfile.phone && user.mobileNumber
            && normalizeMobile(legacyProfile.phone) === normalizeMobile(user.mobileNumber);
        if (!emailMatches && !mobileMatches) {
            return;
        }

        const legacyKeys = {
            addresses: 'it_addresses',
            orders: 'it_orders',
            payment_methods: 'it_payment_methods',
            profile: 'it_user_profile',
        };
        Object.entries(legacyKeys).forEach(([section, legacyKey]) => {
            const scopedKey = userStorageKey(section, userId);
            if (localStorage.getItem(scopedKey) === null) {
                const legacyValue = localStorage.getItem(legacyKey);
                if (legacyValue !== null) {
                    localStorage.setItem(scopedKey, legacyValue);
                }
            }
            localStorage.removeItem(legacyKey);
        });
    }
    catch (error) {
        console.error('Unable to migrate existing account data to the signed-in user.', error);
    }
};

export const CartProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [authLoading, setAuthLoading] = useState(true);
    // Initialize cart from localStorage
    const [cart, setCart] = useState(() => {
        try {
            const saved = localStorage.getItem('it_cart');
            return saved ? JSON.parse(saved) : [];
        }
        catch {
            return [];
        }
    });
    // Addresses
    const [addresses, setAddresses] = useState([]);
    const [activeAddress, setActiveAddress] = useState(() => {
        return addresses.find((a) => a.isDefault) || addresses[0] || null;
    });
    const [editingAddress, setEditingAddress] = useState(null);
    // Payment Methods
    const [paymentMethods, setPaymentMethods] = useState([]);
    const [editingPaymentMethod, setEditingPaymentMethod] = useState(null);
    // User Profile
    const [userProfile, setUserProfile] = useState(INITIAL_USER_PROFILE);
    // Current Pincode & City
    const [currentPincode, setCurrentPincode] = useState('500062');
    const [currentCity, setCurrentCity] = useState('Hyderabad');
    // Orders
    const [orders, setOrders] = useState([]);
    // Coupons
    const [appliedCoupon, setAppliedCoupon] = useState('FESTIVAL10');
    // Toasts
    const [toast, setToast] = useState(null);
    const userStorageId = userProfile.id ? String(userProfile.id) : null;

    const markAuthenticated = (user) => {
        if (!user?.id) {
            throw new Error('The authentication response did not include a user ID.');
        }
        const userId = String(user.id);
        migrateLegacyAccountData(userId, user);
        const savedProfile = readStoredValue(userStorageKey('profile', userId), INITIAL_USER_PROFILE);
        const profile = {
            ...INITIAL_USER_PROFILE,
            ...savedProfile,
            id: userId,
            fullName: user.username || user.name || savedProfile.fullName || 'Customer',
            email: user.email || '',
            phone: user.mobileNumber || user.phone || '',
            memberSince: user.createdAt?.slice(0, 4) || savedProfile.memberSince || '',
        };
        const nextAddresses = readStoredValue(userStorageKey('addresses', userId), []);
        setUserProfile(profile);
        setAddresses(nextAddresses);
        setActiveAddress(nextAddresses.find((address) => address.isDefault) || nextAddresses[0] || null);
        setOrders(readStoredValue(userStorageKey('orders', userId), []));
        setPaymentMethods(readStoredValue(userStorageKey('payment_methods', userId), []));
        setIsAuthenticated(true);
        setAuthLoading(false);
        try {
            localStorage.setItem(AUTH_HINT_KEY, 'true');
        }
        catch (error) {
            console.error(error);
        }
    };
    const clearAuthentication = () => {
        setIsAuthenticated(false);
        setAuthLoading(false);
        setUserProfile(INITIAL_USER_PROFILE);
        setAddresses([]);
        setActiveAddress(null);
        setOrders([]);
        setPaymentMethods([]);
        try {
            localStorage.removeItem(AUTH_HINT_KEY);
        }
        catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        let isMounted = true;
        const verifySession = () => {
            setAuthLoading(true);
            getCurrentUser()
                .then((user) => {
                    if (isMounted) {
                        if (user) {
                            markAuthenticated(user);
                        } else {
                            clearAuthentication();
                        }
                    }
                })
                .catch((error) => {
                    console.error('Unable to verify the current account session.', error);
                })
                .finally(() => {
                    if (isMounted) {
                        setAuthLoading(false);
                    }
                });
        };
        let hasSessionHint = false;
        try {
            hasSessionHint = localStorage.getItem(AUTH_HINT_KEY) === 'true';
        }
        catch (error) {
            console.error(error);
        }
        if (hasSessionHint) {
            verifySession();
        } else {
            setAuthLoading(false);
        }
        const handleStorageChange = (event) => {
            if (event.key !== AUTH_HINT_KEY) {
                return;
            }
            if (event.newValue === 'true') {
                verifySession();
            } else {
                clearAuthentication();
            }
        };
        window.addEventListener('storage', handleStorageChange);
        return () => {
            isMounted = false;
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    // Sync cart to localStorage
    useEffect(() => {
        try {
            localStorage.setItem('it_cart', JSON.stringify(cart));
        }
        catch (e) {
            console.error(e);
        }
    }, [cart]);
    // Sync addresses to localStorage
    useEffect(() => {
        if (!isAuthenticated || !userStorageId)
            return;
        try {
            localStorage.setItem(userStorageKey('addresses', userStorageId), JSON.stringify(addresses));
        }
        catch (e) {
            console.error(e);
        }
    }, [addresses, isAuthenticated, userStorageId]);
    // Sync orders to localStorage
    useEffect(() => {
        if (!isAuthenticated || !userStorageId)
            return;
        try {
            localStorage.setItem(userStorageKey('orders', userStorageId), JSON.stringify(orders));
        }
        catch (e) {
            console.error(e);
        }
    }, [isAuthenticated, orders, userStorageId]);
    // Sync payment methods to localStorage
    useEffect(() => {
        if (!isAuthenticated || !userStorageId)
            return;
        try {
            localStorage.setItem(userStorageKey('payment_methods', userStorageId), JSON.stringify(paymentMethods));
        }
        catch (e) {
            console.error(e);
        }
    }, [isAuthenticated, paymentMethods, userStorageId]);
    // Sync user profile to localStorage
    useEffect(() => {
        if (!isAuthenticated || !userStorageId)
            return;
        try {
            localStorage.setItem(userStorageKey('profile', userStorageId), JSON.stringify(userProfile));
        }
        catch (e) {
            console.error(e);
        }
    }, [isAuthenticated, userProfile, userStorageId]);
    const showToast = (title, description, image) => {
        const id = Date.now().toString();
        setToast({ id, title, description, image });
        setTimeout(() => {
            setToast((current) => (current?.id === id ? null : current));
        }, 3800);
    };
    const dismissToast = () => {
        setToast(null);
    };
    const addToCart = (product, quantity = 1, variant) => {
        const chosenVariant = variant || (product.variants ? product.variants.options[0] : undefined);
        setCart((prevCart) => {
            const existingIndex = prevCart.findIndex((item) => item.product.id === product.id && item.selectedVariant === chosenVariant);
            if (existingIndex > -1) {
                const updated = [...prevCart];
                updated[existingIndex].quantity += quantity;
                return updated;
            }
            else {
                return [...prevCart, { product, quantity, selectedVariant: chosenVariant }];
            }
        });
        showToast('Added to Cart', `${product.name.slice(0, 40)}...`, product.image);
    };
    const removeFromCart = (productId, variant) => {
        setCart((prev) => prev.filter((item) => !(item.product.id === productId && item.selectedVariant === variant)));
    };
    const updateQuantity = (productId, quantity, variant) => {
        if (quantity <= 0) {
            removeFromCart(productId, variant);
            return;
        }
        setCart((prev) => prev.map((item) => {
            if (item.product.id === productId && item.selectedVariant === variant) {
                return { ...item, quantity };
            }
            return item;
        }));
    };
    const clearCart = () => {
        setCart([]);
    };
    const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const savingsTotal = cart.reduce((acc, item) => acc + (item.product.originalPrice - item.product.price) * item.quantity, 0);
    // Free shipping above ₹499
    const shippingFee = subtotal === 0 || subtotal >= 499 ? 0 : 49;
    // Coupon discount
    let couponDiscount = 0;
    if (appliedCoupon === 'FESTIVAL10') {
        couponDiscount = Math.round(subtotal * 0.1);
    }
    else if (appliedCoupon === 'FREESHIP') {
        couponDiscount = shippingFee;
    }
    else if (appliedCoupon === 'BIGDEAL20') {
        couponDiscount = Math.round(subtotal * 0.2);
    }
    // SBI Card 10% instant discount (max ₹500)
    const sbiCardDiscount = Math.min(500, Math.round(subtotal * 0.1));
    const finalTotal = Math.max(0, subtotal - couponDiscount + shippingFee);
    const applyCoupon = (code) => {
        const clean = code.trim().toUpperCase();
        if (clean === 'FESTIVAL10') {
            setAppliedCoupon('FESTIVAL10');
            return { success: true, message: '🎉 FESTIVAL10 applied! 10% instant savings.' };
        }
        if (clean === 'BIGDEAL20') {
            if (subtotal < 1000) {
                return { success: false, message: 'BIGDEAL20 requires minimum order of ₹1000.' };
            }
            setAppliedCoupon('BIGDEAL20');
            return { success: true, message: '💥 BIGDEAL20 applied! 20% festival bonus savings.' };
        }
        if (clean === 'FREESHIP') {
            setAppliedCoupon('FREESHIP');
            return { success: true, message: '🚚 FREESHIP applied! Free Delivery on your order.' };
        }
        return { success: false, message: 'Invalid coupon code. Try FESTIVAL10 or BIGDEAL20' };
    };
    const removeCoupon = () => {
        setAppliedCoupon(null);
    };
    // Addresses CRUD
    const addAddress = (newAddrData) => {
        const id = `addr-${Date.now()}`;
        const newAddr = { ...newAddrData, id };
        const updated = [newAddr, ...addresses.map((a) => (newAddr.isDefault ? { ...a, isDefault: false } : a))];
        setAddresses(updated);
        setActiveAddress(newAddr);
        showToast('Address Added', `${newAddr.fullName} · ${newAddr.city}`);
        return newAddr;
    };
    const updateAddress = (id, updatedData) => {
        setAddresses((prev) => prev.map((addr) => {
            if (addr.id === id) {
                const merged = { ...addr, ...updatedData };
                if (activeAddress?.id === id) {
                    setActiveAddress(merged);
                }
                return merged;
            }
            if (updatedData.isDefault) {
                return { ...addr, isDefault: false };
            }
            return addr;
        }));
        showToast('Address Updated', 'Delivery address details modified successfully');
    };
    const deleteAddress = (id) => {
        if (addresses.length <= 1) {
            showToast('Action Denied', 'At least one address must be kept for deliveries');
            return;
        }
        const filtered = addresses.filter((a) => a.id !== id);
        setAddresses(filtered);
        if (activeAddress?.id === id) {
            setActiveAddress(filtered[0] || null);
        }
        showToast('Address Removed', 'Delivery address deleted');
    };
    const setDefaultAddress = (id) => {
        setAddresses((prev) => prev.map((a) => ({
            ...a,
            isDefault: a.id === id,
        })));
        const found = addresses.find((a) => a.id === id);
        if (found) {
            setActiveAddress(found);
            showToast('Default Address Set', `${found.fullName} (${found.type})`);
        }
    };
    const updateDeliveryPincode = (pincode, city) => {
        setCurrentPincode(pincode);
        setCurrentCity(city);
        showToast('Delivery Location Updated', `Delivering to ${city} (${pincode})`);
    };
    const placeOrder = (paymentMethod, address) => {
        const orderItems = cart.map((item) => ({
            productId: item.product.id,
            name: item.product.name,
            price: item.product.price,
            image: item.product.image,
            quantity: item.quantity,
            variant: item.selectedVariant,
        }));
        const orderNumber = `IT-${Date.now().toString().slice(-6)}-${Math.floor(1000 + Math.random() * 9000)}`;
        const newOrder = {
            id: `ord-${Date.now()}`,
            orderNumber,
            date: new Date().toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
            }),
            items: orderItems,
            subtotal,
            discount: couponDiscount,
            shipping: shippingFee,
            total: finalTotal,
            paymentMethod,
            deliveryAddress: address,
            deliveryDate: 'Tomorrow, by 2:00 PM',
            status: 'Confirmed',
            trackingSteps: [
                {
                    title: 'Order Confirmed',
                    description: 'Payment authorized & order placed successfully.',
                    completed: true,
                    date: 'Today, Just now',
                },
                {
                    title: 'Packing at Hyderabad Hub',
                    description: 'State treasures gathered & packed with festival care.',
                    completed: false,
                    date: 'Expected Today, 6:00 PM',
                },
                {
                    title: 'Dispatched with Express Logistics',
                    description: 'Tracking ID: EXP-IND-8849204',
                    completed: false,
                    date: 'Expected Tomorrow, 6:00 AM',
                },
                {
                    title: 'Delivered',
                    description: `Handing over to ${address.fullName} at ${address.city}`,
                    completed: false,
                    date: 'Expected Tomorrow, by 2:00 PM',
                },
            ],
        };
        setOrders((prev) => [newOrder, ...prev]);
        clearCart();
        return newOrder;
    };
    const requestOrderReturn = (orderId, reason) => {
        setOrders((prev) => prev.map((order) => {
            if (order.id === orderId) {
                return {
                    ...order,
                    status: 'Return Requested',
                    returnDetails: {
                        reason,
                        requestedAt: new Date().toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                        }),
                        status: 'Pending Pickup',
                    },
                };
            }
            return order;
        }));
        showToast('Return Initiated', 'Courier pickup scheduled within 48 hours with full refund');
    };
    // Payment Methods CRUD
    const addPaymentMethod = (newMethodData) => {
        const id = `pm-${Date.now()}`;
        const newMethod = { ...newMethodData, id };
        const updated = [newMethod, ...paymentMethods.map((m) => (newMethod.isDefault ? { ...m, isDefault: false } : m))];
        setPaymentMethods(updated);
        showToast('Payment Method Added', `${newMethod.type === 'card' ? 'Card' : newMethod.type === 'upi' ? 'UPI' : 'Net Banking'} saved successfully`);
        return newMethod;
    };
    const deletePaymentMethod = (id) => {
        if (paymentMethods.length <= 1) {
            showToast('Action Denied', 'At least one payment method must be kept');
            return;
        }
        const filtered = paymentMethods.filter((m) => m.id !== id);
        setPaymentMethods(filtered);
        showToast('Payment Method Removed', 'Payment method deleted successfully');
    };
    const setDefaultPaymentMethod = (id) => {
        setPaymentMethods((prev) => prev.map((m) => ({
            ...m,
            isDefault: m.id === id,
        })));
        const found = paymentMethods.find((m) => m.id === id);
        if (found) {
            showToast('Default Payment Set', `${found.type === 'card' ? 'Card' : found.type === 'upi' ? 'UPI' : 'Net Banking'} set as default`);
        }
    };
    const updateUserProfile = (updates) => {
        setUserProfile((prev) => ({ ...prev, ...updates }));
        showToast('Profile Updated', 'Your profile information has been updated successfully');
    };
    return React.createElement(CartContext.Provider, { value: {
            cart,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            totalItemsCount,
            subtotal,
            savingsTotal,
            shippingFee,
            appliedCoupon,
            couponDiscount,
            sbiCardDiscount,
            finalTotal,
            applyCoupon,
            removeCoupon,
            addresses,
            activeAddress,
            setActiveAddress,
            addAddress,
            updateAddress,
            deleteAddress,
            setDefaultAddress,
            editingAddress,
            setEditingAddress,
            currentPincode,
            currentCity,
            updateDeliveryPincode,
            orders,
            placeOrder,
            requestOrderReturn,
            paymentMethods,
            addPaymentMethod,
            deletePaymentMethod,
            setDefaultPaymentMethod,
            editingPaymentMethod,
            setEditingPaymentMethod,
            isAuthenticated,
            authLoading,
            markAuthenticated,
            clearAuthentication,
            userProfile,
            updateUserProfile,
            toast,
            dismissToast,
        } }, children);
};
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
