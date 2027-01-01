import React, { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Package, MapPin, Headphones, RotateCcw, Plus, Edit2, Trash2, CheckCircle2, AlertCircle, Clock, PhoneCall, ChevronRight, CreditCard, Smartphone, Building2, UserRoundX, LogOut, Store } from 'lucide-react';
import { useCart } from '../../../app/store';
import { OrdersHistoryModal } from '../orders/OrdersPage';
import { getAuthErrorMessage, signOut } from '../../auth/auth.api';
import { VendorRequestForm } from './components/VendorRequestForm';

const GuestAccountPrompt = ({ location }) => {
    const returnTo = `${location.pathname}${location.search}`;

    return (<section className="mx-auto w-full max-w-5xl px-3 py-4 sm:px-4 sm:py-5">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[10px]">
        <Link to="/" className="text-cyan-800 hover:underline">Home</Link>
        <ChevronRight className="h-3 w-3 text-slate-400"/>
        <span className="font-semibold text-rose-600">Your Account (Guest)</span>
      </nav>

      <div className="mx-auto mt-5 max-w-xl rounded-lg border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6 sm:py-6">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-amber-400 bg-amber-50 text-amber-700">
            <UserRoundX className="h-6 w-6"/>
          </div>
          <p className="mt-3 text-[10px] font-bold uppercase tracking-wide text-slate-500">Guest Session</p>
          <h1 className="mt-1 text-lg font-bold tracking-tight text-slate-900">Sign in to view your account</h1>
          <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-slate-600">
            You are currently browsing as a Guest, so no personal orders, saved addresses, or payment methods are linked yet. Log in or create an account to access your full Indian Things account hub.
          </p>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Link to="/login" state={{ returnTo }} className="rounded-full border border-amber-500 bg-amber-400 px-5 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-500">
              Sign in to your account
            </Link>
            <Link to="/register" state={{ returnTo }} className="rounded-full border border-slate-300 bg-white px-5 py-2 text-xs font-bold text-slate-800 transition hover:bg-slate-50">
              Create your account
            </Link>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 sm:grid-cols-3 sm:gap-2">
          <div className="flex items-start gap-2">
            <Package className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700"/>
            <div>
              <p className="text-[10px] font-bold text-slate-800">Track Orders</p>
              <p className="text-[9px] leading-4 text-slate-500">Live delivery updates &amp; 7-day returns</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700"/>
            <div>
              <p className="text-[10px] font-bold text-slate-800">Saved Addresses</p>
              <p className="text-[9px] leading-4 text-slate-500">Faster one-click festival checkout</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700"/>
            <div>
              <p className="text-[10px] font-bold text-slate-800">Payment Methods</p>
              <p className="text-[9px] leading-4 text-slate-500">UPI, SBI cards &amp; instant discounts</p>
            </div>
          </div>
        </div>

        <div className="mt-3 text-center">
          <Link to="/" className="text-[10px] font-semibold text-cyan-800 hover:underline">
            <ArrowLeft className="mr-1 inline h-3 w-3"/>Continue shopping as Guest
          </Link>
        </div>
      </div>
    </section>);
};

export const AccountModal = () => {
    const { orders, addresses, addAddress, updateAddress, deleteAddress, setDefaultAddress, requestOrderReturn, paymentMethods, addPaymentMethod, deletePaymentMethod, setDefaultPaymentMethod, isAuthenticated, authLoading, userProfile, updateUserProfile, clearAuthentication, currentCity, currentPincode, } = useCart();
    const { section } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const returnTo = typeof location.state?.returnTo === 'string' ? location.state.returnTo : '/';
    const accountActiveTab = (section || 'orders');
    const setAccountActiveTab = (tab) => navigate(`/account/${tab}`, { state: location.state });
    // Address editing state
    const [editingAddressId, setEditingAddressId] = useState(null);
    const [isAddingNew, setIsAddingNew] = useState(false);
    const [addrForm, setAddrForm] = useState({
        fullName: '',
        phone: '',
        pincode: '500062',
        houseFlat: '',
        streetArea: '',
        landmark: '',
        city: 'Hyderabad',
        state: 'Telangana',
        type: 'Home',
        isDefault: false,
    });
    const [addrError, setAddrError] = useState('');
    // Support Ticket Form State
    const [supportCategory, setSupportCategory] = useState('Order Tracking');
    const [supportMessage, setSupportMessage] = useState('');
    const [supportSuccessMsg, setSupportSuccessMsg] = useState('');
    // Return request modal state
    const [returnReason, setReturnReason] = useState('Damaged during transit / Item mismatch');
    // Payment method form state
    const [isAddingPaymentMethod, setIsAddingPaymentMethod] = useState(false);
    const [editingPaymentMethodId, setEditingPaymentMethodId] = useState(null);
    const [paymentForm, setPaymentForm] = useState({
        type: 'card',
        isDefault: false,
        cardNumber: '',
        cardHolder: '',
        cardExpiry: '',
        cardType: 'visa',
        upiId: '',
        upiApp: 'gpay',
        bankName: 'sbi',
        accountLast4: '',
    });
    const [paymentFormError, setPaymentFormError] = useState('');
    // User Profile form state
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [profileForm, setProfileForm] = useState({
        fullName: userProfile.fullName,
        email: userProfile.email,
        phone: userProfile.phone,
        dateOfBirth: userProfile.dateOfBirth || '',
        gender: userProfile.gender || 'male',
    });
    const [preferencesForm, setPreferencesForm] = useState(userProfile.preferences);
    const [signOutError, setSignOutError] = useState('');
    const [isSigningOut, setIsSigningOut] = useState(false);
    const handleStartEdit = (addr) => {
        setEditingAddressId(addr.id);
        setIsAddingNew(false);
        setAddrForm({
            fullName: addr.fullName,
            phone: addr.phone,
            pincode: addr.pincode,
            houseFlat: addr.houseFlat,
            streetArea: addr.streetArea,
            landmark: addr.landmark || '',
            city: addr.city,
            state: addr.state,
            type: addr.type,
            isDefault: addr.isDefault,
        });
        setAddrError('');
    };
    const handleStartAdd = () => {
        setIsAddingNew(true);
        setEditingAddressId(null);
        setAddrForm({
            fullName: '',
            phone: '9876543210',
            pincode: '500062',
            houseFlat: '',
            streetArea: '',
            landmark: '',
            city: 'Hyderabad',
            state: 'Telangana',
            type: 'Home',
            isDefault: addresses.length === 0,
        });
        setAddrError('');
    };
    const handleSaveAddress = (e) => {
        e.preventDefault();
        if (!addrForm.fullName.trim() || !addrForm.phone.trim() || !addrForm.houseFlat.trim() || !addrForm.streetArea.trim()) {
            setAddrError('Please provide all required address details.');
            return;
        }
        if (addrForm.phone.replace(/\D/g, '').length < 10) {
            setAddrError('Please enter a valid 10-digit mobile number.');
            return;
        }
        if (editingAddressId) {
            updateAddress(editingAddressId, addrForm);
            setEditingAddressId(null);
        }
        else if (isAddingNew) {
            addAddress(addrForm);
            setIsAddingNew(false);
        }
        setAddrError('');
    };
    const handleSubmitSupport = (e) => {
        e.preventDefault();
        if (!supportMessage.trim())
            return;
        setSupportSuccessMsg(`Support Ticket #IT-${Math.floor(100000 + Math.random() * 900000)} created. An Indian Things customer executive will call back on +91 9876543210 within 15 minutes.`);
        setSupportMessage('');
        setTimeout(() => setSupportSuccessMsg(''), 7000);
    };
    const handleConfirmReturn = (orderId) => {
        requestOrderReturn(orderId, returnReason);
    };
    const returnEligibleOrders = orders.filter((order) => order.status === 'Delivered' || order.status === 'Return Requested');
    // Payment method handlers
    const handleStartAddPaymentMethod = () => {
        setIsAddingPaymentMethod(true);
        setEditingPaymentMethodId(null);
        setPaymentForm({
            type: 'card',
            isDefault: paymentMethods.length === 0,
            cardNumber: '',
            cardHolder: '',
            cardExpiry: '',
            cardType: 'visa',
            upiId: '',
            upiApp: 'gpay',
            bankName: 'sbi',
            accountLast4: '',
        });
        setPaymentFormError('');
    };
    const handleStartEditPaymentMethod = (method) => {
        setIsAddingPaymentMethod(true);
        setEditingPaymentMethodId(method.id);
        setPaymentForm({
            type: method.type,
            isDefault: method.isDefault,
            cardNumber: method.cardNumber || '',
            cardHolder: method.cardHolder || '',
            cardExpiry: method.cardExpiry || '',
            cardType: method.cardType || 'visa',
            upiId: method.upiId || '',
            upiApp: method.upiApp || 'gpay',
            bankName: method.bankName || 'sbi',
            accountLast4: method.accountLast4 || '',
        });
        setPaymentFormError('');
    };
    const handleSavePaymentMethod = (e) => {
        e.preventDefault();
        if (paymentForm.type === 'card') {
            if (!paymentForm.cardNumber.trim() || !paymentForm.cardHolder.trim() || !paymentForm.cardExpiry.trim()) {
                setPaymentFormError('Please fill in all card details.');
                return;
            }
            if (paymentForm.cardNumber.replace(/\D/g, '').length < 16) {
                setPaymentFormError('Please enter a valid 16-digit card number.');
                return;
            }
        }
        else if (paymentForm.type === 'upi') {
            if (!paymentForm.upiId.trim() || !paymentForm.upiId.includes('@')) {
                setPaymentFormError('Please enter a valid UPI ID (e.g., name@bank).');
                return;
            }
        }
        else if (paymentForm.type === 'netbanking') {
            if (!paymentForm.bankName || !paymentForm.accountLast4) {
                setPaymentFormError('Please select bank and enter account details.');
                return;
            }
        }
        if (editingPaymentMethodId) {
            // Update existing payment method
            // For simplicity, we'll delete and re-add
            deletePaymentMethod(editingPaymentMethodId);
        }
        addPaymentMethod(paymentForm);
        setIsAddingPaymentMethod(false);
        setEditingPaymentMethodId(null);
        setPaymentFormError('');
    };
    // User Profile handlers
    const handleSaveProfile = (e) => {
        e.preventDefault();
        updateUserProfile({
            ...profileForm,
            preferences: preferencesForm,
        });
        setIsEditingProfile(false);
    };
    const handleCancelProfileEdit = () => {
        setProfileForm({
            fullName: userProfile.fullName,
            email: userProfile.email,
            phone: userProfile.phone,
            dateOfBirth: userProfile.dateOfBirth || '',
            gender: userProfile.gender || 'male',
        });
        setPreferencesForm(userProfile.preferences);
        setIsEditingProfile(false);
    };
    const handleSignOut = async () => {
        setSignOutError('');
        setIsSigningOut(true);
        try {
            await signOut();
            clearAuthentication();
        } catch (requestError) {
            setSignOutError(getAuthErrorMessage(requestError, 'Unable to sign out. Please try again.'));
        } finally {
            setIsSigningOut(false);
        }
    };
    if (authLoading) {
        return <section className="mx-auto w-full max-w-5xl px-3 py-12 text-center text-sm text-slate-500" role="status">Checking your account…</section>;
    }
    if (!isAuthenticated) {
        return <GuestAccountPrompt location={location}/>;
    }

    return (<section className="mx-auto w-full max-w-[1800px] px-2 py-4 sm:px-3">
        <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-[10px]">
          <Link to="/account/orders" className="text-cyan-800 hover:underline">Your Account</Link>
          <ChevronRight className="h-3 w-3 text-slate-400"/>
          <span className="font-semibold text-rose-600">
            {accountActiveTab === 'orders' && 'Your Orders'}
            {accountActiveTab === 'addresses' && 'Your Addresses'}
            {accountActiveTab === 'support' && 'Customer Service'}
            {accountActiveTab === 'returns' && 'Returns & Refunds'}
            {accountActiveTab === 'payments' && 'Payment Methods'}
            {accountActiveTab === 'vendor-request' && 'Request to Become a Vendor'}
          </span>
        </nav>
        {/* Top Header & User Profile Bar */}
        <div className="mb-3 flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-500 text-sm font-bold text-slate-950">
              {isAuthenticated ? userProfile.fullName.split(' ').map(n => n[0]).join('').toUpperCase() : 'G'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-slate-900">
                  {isAuthenticated ? `Hello, ${userProfile.fullName}` : 'Welcome, Guest'}
                </h1>
                {isAuthenticated && (<span className={`rounded px-2 py-0.5 text-[10px] font-bold border ${userProfile.membershipLevel === 'prime'
                ? 'bg-amber-100 text-amber-800 border-amber-300'
                : userProfile.membershipLevel === 'premium'
                    ? 'bg-amber-100 text-amber-800 border-amber-200'
                    : 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                    {userProfile.membershipLevel === 'prime' ? 'Prime Member' : userProfile.membershipLevel === 'premium' ? 'Premium' : 'Standard'}
                  </span>)}
              </div>
              <p className="mt-0.5 text-[10px] text-slate-500">
                {isAuthenticated
            ? `${userProfile.email} · +91 ${userProfile.phone} · Member since ${userProfile.memberSince}`
            : 'Sign in at checkout to place your order.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isAuthenticated && (<>
              <button onClick={() => setIsEditingProfile(!isEditingProfile)} className="flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50">
                <Edit2 className="h-3.5 w-3.5"/>
                <span>{isEditingProfile ? 'Cancel' : 'Edit Profile'}</span>
              </button>
              <button onClick={handleSignOut} disabled={isSigningOut} className="flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-60">
                <LogOut className="h-3.5 w-3.5"/>
                <span>{isSigningOut ? 'Signing out…' : 'Sign out'}</span>
              </button>
            </>)}
            <button onClick={() => navigate(returnTo)} className="flex items-center gap-1.5 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-500" aria-label="Continue shopping">
              <ArrowLeft className="h-4 w-4"/>
              Continue shopping
            </button>
          </div>
        </div>
        {signOutError && <p role="alert" className="mb-3 rounded border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">{signOutError}</p>}

        {/* Profile Edit Form (shows when editing) */}
        {isEditingProfile && (<div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Full Name</label>
                  <input type="text" value={profileForm.fullName} onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:outline-none"/>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Email</label>
                  <input type="email" value={profileForm.email} onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:outline-none"/>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Phone</label>
                  <input type="tel" value={profileForm.phone} onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:outline-none"/>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Date of Birth</label>
                  <input type="text" value={profileForm.dateOfBirth} onChange={(e) => setProfileForm({ ...profileForm, dateOfBirth: e.target.value })} placeholder="DD-MM-YYYY" className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:outline-none"/>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Gender</label>
                <div className="mt-1 flex gap-4">
                  {['male', 'female', 'other'].map((gender) => (<label key={gender} className="flex items-center gap-1.5 text-xs cursor-pointer">
                      <input type="radio" name="gender" checked={profileForm.gender === gender} onChange={() => setProfileForm({ ...profileForm, gender: gender })}/>
                      <span className="capitalize">{gender}</span>
                    </label>))}
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4">
                <h4 className="text-xs font-bold text-slate-900 mb-3">Notification Preferences</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex items-center gap-2 text-xs cursor-pointer">
                    <input type="checkbox" checked={preferencesForm.emailNotifications} onChange={(e) => setPreferencesForm({ ...preferencesForm, emailNotifications: e.target.checked })}/>
                    <span>Email Notifications</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs cursor-pointer">
                    <input type="checkbox" checked={preferencesForm.smsNotifications} onChange={(e) => setPreferencesForm({ ...preferencesForm, smsNotifications: e.target.checked })}/>
                    <span>SMS Notifications</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs cursor-pointer">
                    <input type="checkbox" checked={preferencesForm.promotionalOffers} onChange={(e) => setPreferencesForm({ ...preferencesForm, promotionalOffers: e.target.checked })}/>
                    <span>Promotional Offers</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs cursor-pointer">
                    <input type="checkbox" checked={preferencesForm.orderUpdates} onChange={(e) => setPreferencesForm({ ...preferencesForm, orderUpdates: e.target.checked })}/>
                    <span>Order Updates</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-2">
                <button type="submit" className="rounded-lg bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-500 shadow-xs">
                  Save Changes
                </button>
                <button type="button" onClick={handleCancelProfileEdit} className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100">
                  Cancel
                </button>
              </div>
            </form>
          </div>)}

        <div className="grid items-start gap-3 md:grid-cols-[190px_minmax(0,1fr)]">
          <aside className="rounded-lg border border-slate-200 bg-white p-3">
            <h2 className="mb-2 border-b border-slate-200 pb-2 text-xs font-bold text-slate-900">Quick links</h2>
            <nav aria-label="Account sections" className="space-y-0.5">
              {[
            { id: 'orders', label: `Your Orders (${orders.length})`, icon: Package },
            { id: 'addresses', label: `Your Addresses (${addresses.length})`, icon: MapPin },
            { id: 'support', label: 'Customer Service', icon: Headphones },
            { id: 'returns', label: 'Returns & Refunds', icon: RotateCcw },
            { id: 'payments', label: `Payment Methods (${paymentMethods.length})`, icon: CreditCard },
            { id: 'vendor-request', label: 'Request to become a vendor', icon: Store },
        ].map(({ id, label, icon: Icon }) => (<button key={id} onClick={() => setAccountActiveTab(id)} className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-xs transition-colors ${accountActiveTab === id
                ? 'bg-slate-100 font-bold text-slate-900'
                : 'text-slate-700 hover:bg-slate-50'}`}>
                  <Icon className={`h-3.5 w-3.5 shrink-0 ${accountActiveTab === id ? 'text-amber-600' : 'text-slate-500'}`}/>
                  <span>{label}</span>
                  <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-slate-400"/>
                </button>))}
            </nav>
          </aside>

          <div className="min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white">
            {accountActiveTab !== 'orders' && accountActiveTab !== 'vendor-request' && (<div className="border-b border-slate-200 px-4 py-3">
              <h2 className="text-lg font-bold text-slate-900">
                {accountActiveTab === 'orders' && 'Your Orders'}
                {accountActiveTab === 'addresses' && 'Your Addresses'}
                {accountActiveTab === 'support' && 'Customer Service'}
                {accountActiveTab === 'returns' && 'Returns & Refunds'}
                {accountActiveTab === 'payments' && 'Payment Methods'}
                {accountActiveTab === 'vendor-request' && 'Request to Become a Vendor'}
              </h2>
            </div>)}
            <div className={accountActiveTab === 'orders' ? 'p-0' : 'bg-white p-3 sm:p-4'}>
          {accountActiveTab === 'orders' && <OrdersHistoryModal embeddedInAccount/>}
          {accountActiveTab === 'vendor-request' && (
            <VendorRequestForm userProfile={userProfile} addresses={addresses} />
          )}

          {/* ================= TAB 2: ADDRESSES (ADD & EDIT OPTIONS) ================= */}
          {accountActiveTab === 'addresses' && (<div className="space-y-5 max-w-3xl mx-auto">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Your Saved Delivery Addresses ({addresses.length})
                  </h4>
                  <p className="text-xs text-slate-500">
                    Add new addresses or edit existing ones for speedy checkout.
                  </p>
                </div>
                {!isAddingNew && !editingAddressId && (<button onClick={handleStartAdd} className="flex items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-500 shadow-xs">
                    <Plus className="h-4 w-4"/>
                    <span>Add New Address</span>
                  </button>)}
              </div>

              {/* Add / Edit Form Modal Box */}
              {(isAddingNew || editingAddressId) && (<form onSubmit={handleSaveAddress} className="rounded-xl border-2 border-amber-400 bg-white p-5 shadow-md space-y-4">
                  <div className="flex items-center justify-between border-b pb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
                      {editingAddressId ? 'Edit Delivery Address' : 'Add New Delivery Address'}
                    </span>
                    <button type="button" onClick={() => {
                    setIsAddingNew(false);
                    setEditingAddressId(null);
                }} className="text-xs text-slate-500 hover:text-slate-800 underline">
                      Cancel
                    </button>
                  </div>

                  {addrError && (<div className="rounded bg-rose-100 p-2 text-xs text-rose-800 flex items-center gap-1.5">
                      <AlertCircle className="h-4 w-4 shrink-0"/>
                      <span>{addrError}</span>
                    </div>)}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-700">Full Name *</label>
                      <input type="text" required value={addrForm.fullName} onChange={(e) => setAddrForm({ ...addrForm, fullName: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:outline-none"/>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700">Phone Number (10 digits) *</label>
                      <input type="tel" required value={addrForm.phone} onChange={(e) => setAddrForm({ ...addrForm, phone: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:outline-none"/>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-700">PIN Code *</label>
                      <input type="text" required value={addrForm.pincode} onChange={(e) => setAddrForm({ ...addrForm, pincode: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:outline-none"/>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700">City *</label>
                      <input type="text" required value={addrForm.city} onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:outline-none"/>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700">State *</label>
                      <input type="text" required value={addrForm.state} onChange={(e) => setAddrForm({ ...addrForm, state: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:outline-none"/>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">Flat, House no., Building *</label>
                    <input type="text" required value={addrForm.houseFlat} onChange={(e) => setAddrForm({ ...addrForm, houseFlat: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:outline-none"/>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">Area, Colony, Street, Sector *</label>
                    <input type="text" required value={addrForm.streetArea} onChange={(e) => setAddrForm({ ...addrForm, streetArea: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:outline-none"/>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700">Landmark (Optional)</label>
                    <input type="text" value={addrForm.landmark || ''} onChange={(e) => setAddrForm({ ...addrForm, landmark: e.target.value })} placeholder="e.g. Near Metro Station / Opposite Bank" className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:outline-none"/>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-slate-700">Type:</span>
                      <label className="flex items-center gap-1 text-xs cursor-pointer">
                        <input type="radio" name="accAddrType" checked={addrForm.type === 'Home'} onChange={() => setAddrForm({ ...addrForm, type: 'Home' })}/>
                        <span>Home</span>
                      </label>
                      <label className="flex items-center gap-1 text-xs cursor-pointer">
                        <input type="radio" name="accAddrType" checked={addrForm.type === 'Work'} onChange={() => setAddrForm({ ...addrForm, type: 'Work' })}/>
                        <span>Work / Office</span>
                      </label>
                    </div>

                    <label className="flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                      <input type="checkbox" checked={addrForm.isDefault} onChange={(e) => setAddrForm({ ...addrForm, isDefault: e.target.checked })}/>
                      <span>Make this my default address</span>
                    </label>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button type="submit" className="flex-1 rounded-lg bg-amber-400 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-500 shadow-xs">
                      {editingAddressId ? 'Save Changes' : 'Add Address'}
                    </button>
                    <button type="button" onClick={() => {
                    setIsAddingNew(false);
                    setEditingAddressId(null);
                }} className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100">
                      Cancel
                    </button>
                  </div>
                </form>)}

              {/* Addresses List with Edit & Delete Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {addresses.length === 0 && !isAddingNew && !editingAddressId && (<button type="button" onClick={handleStartAdd} className="flex min-h-36 flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white p-4 text-center text-slate-500 transition hover:border-amber-400 hover:bg-amber-50/40">
                  <MapPin className="h-7 w-7 text-slate-400"/>
                  <span className="mt-2 text-sm font-semibold text-slate-700">Add address</span>
                  <span className="mt-1 text-[10px]">Save home, office, or gift delivery addresses</span>
                </button>)}
                {addresses.length === 0 && (<div className="flex min-h-36 flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-wide text-emerald-700">Current delivery location</p>
                    <p className="mt-1 text-sm font-bold text-slate-900">{currentCity}, Telangana</p>
                    <p className="mt-1 text-[10px] text-slate-500">PIN: {currentPincode}</p>
                    <p className="mt-1 text-[10px] text-slate-500">Eligible for Prime Tomorrow Delivery on festival deals.</p>
                  </div>
                  <button type="button" onClick={() => navigate('/delivery-location', { state: { returnTo: location.pathname } })} className="mt-3 self-start text-[10px] font-semibold text-cyan-800 hover:underline">
                    Change pin code
                  </button>
                </div>)}
                {addresses.map((addr) => (<div key={addr.id} className="relative flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                    <div>
                      <div className="flex items-center justify-between pb-2">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-sm text-slate-900">{addr.fullName}</span>
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold uppercase text-slate-600">
                            {addr.type}
                          </span>
                        </div>
                        {addr.isDefault && (<span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                            Default Address
                          </span>)}
                      </div>

                      <p className="text-xs text-slate-600 mt-1">{addr.houseFlat}, {addr.streetArea}</p>
                      {addr.landmark && (<p className="text-xs text-slate-500">Landmark: {addr.landmark}</p>)}
                      <p className="text-xs font-semibold text-slate-800 mt-0.5">
                        {addr.city}, {addr.state} - {addr.pincode}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">Phone: {addr.phone}</p>
                    </div>

                    {/* Edit, Set Default, and Delete buttons */}
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                      <div className="flex items-center gap-3">
                        <button onClick={() => handleStartEdit(addr)} className="flex items-center gap-1 font-bold text-amber-600 hover:text-amber-700">
                          <Edit2 className="h-3.5 w-3.5"/>
                          <span>Edit</span>
                        </button>

                        {!addr.isDefault && (<button onClick={() => setDefaultAddress(addr.id)} className="text-slate-600 hover:text-slate-900 underline">
                            Set as default
                          </button>)}
                      </div>

                      {addresses.length > 1 && (<button onClick={() => deleteAddress(addr.id)} className="flex items-center gap-1 text-rose-600 hover:text-rose-700" title="Delete address">
                          <Trash2 className="h-3.5 w-3.5"/>
                          <span>Delete</span>
                        </button>)}
                    </div>
                  </div>))}
              </div>
            </div>)}

          {/* ================= TAB 3: CUSTOMER SUPPORT ================= */}
          {accountActiveTab === 'support' && (<div className="space-y-3 max-w-3xl mx-auto">
              <div className="rounded-lg border border-sky-200 bg-sky-50/60 p-3">
                <div className="flex items-center gap-2 text-xs font-bold text-sky-900">
                  <Headphones className="h-5 w-5 text-sky-700"/>
                  <span>Indian Things Customer Assistance Hub</span>
                </div>
                <p className="mt-1 text-[10px] leading-4 text-sky-800">
                  We are here 24/7 during the Great Indian Festival to assist with your orders, artisanal craft verification, and payments.
                </p>

                <div className="mt-2 flex flex-wrap gap-4 text-[10px] font-semibold text-sky-950">
                  <div className="flex items-center gap-1.5">
                    <PhoneCall className="h-3.5 w-3.5 text-sky-600"/>
                    <span>Toll Free: 1800-209-INDIAN (4634)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-sky-600"/>
                    <span>Response Time: &lt; 5 minutes</span>
                  </div>
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-3">
                <button type="button" onClick={() => setAccountActiveTab('orders')} className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-left transition hover:border-amber-300">
                  <Package className="h-4 w-4 shrink-0 text-amber-600"/>
                  <span><span className="block text-[10px] font-bold text-slate-900">Track your package</span><span className="block text-[9px] text-slate-500">Check live ETA</span></span>
                </button>
                <button type="button" onClick={() => setAccountActiveTab('returns')} className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-left transition hover:border-amber-300">
                  <RotateCcw className="h-4 w-4 shrink-0 text-cyan-700"/>
                  <span><span className="block text-[10px] font-bold text-slate-900">Returns &amp; Refunds</span><span className="block text-[9px] text-slate-500">7-day pickup</span></span>
                </button>
                <button type="button" onClick={() => setAccountActiveTab('payments')} className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-left transition hover:border-amber-300">
                  <CreditCard className="h-4 w-4 shrink-0 text-emerald-700"/>
                  <span><span className="block text-[10px] font-bold text-slate-900">Payment &amp; EMI</span><span className="block text-[9px] text-slate-500">SBI 10% instant discount</span></span>
                </button>
              </div>

              {/* Submit a Support Request */}
              <div className="rounded-lg border border-slate-200 bg-white p-4">
                <h4 className="mb-2 text-xs font-bold text-slate-900">Raise a Quick Support Query</h4>

                {supportSuccessMsg && (<div className="mb-3 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-[10px] text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600"/>
                    <span>{supportSuccessMsg}</span>
                  </div>)}

                <form onSubmit={handleSubmitSupport} className="space-y-2">
                  <div>
                    <label className="text-[10px] font-semibold text-slate-700">Query Category</label>
                    <select value={supportCategory} onChange={(e) => setSupportCategory(e.target.value)} className="mt-0.5 w-full rounded-md border border-slate-300 px-2 py-1.5 text-[10px] font-semibold text-slate-800">
                      <option value="Order Tracking">Where is my order? (Tracking &amp; ETA)</option>
                      <option value="Bank Discount">SBI Card 10% Instant Discount inquiry</option>
                      <option value="Address Change">Change Delivery Address for open order</option>
                      <option value="GI Certification">Artisan GI Tag verification inquiry</option>
                      <option value="Damaged Item">Damaged item / Return request</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-700">Describe your issue / question</label>
                    <textarea rows={3} required value={supportMessage} onChange={(e) => setSupportMessage(e.target.value)} placeholder="e.g. Please help me check expedited delivery status for my order..." className="mt-0.5 w-full rounded-md border border-slate-300 p-2 text-[10px] text-slate-900 focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:outline-none"/>
                  </div>

                  <button type="submit" className="rounded-full bg-amber-400 px-4 py-1.5 text-[10px] font-bold text-slate-950 hover:bg-amber-500">
                    Request Instant Agent Callback
                  </button>
                </form>
              </div>

            </div>)}

          {/* ================= TAB 4: RETURN POLICY & REPLACEMENT ================= */}
          {accountActiveTab === 'returns' && (<div className="space-y-6 max-w-3xl mx-auto">
              <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4">
                <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
                  <RotateCcw className="h-5 w-5 text-rose-600"/>
                  <span>Indian Things 7-Day Hassle-Free Return &amp; Replacement Policy</span>
                </div>
                <p className="text-xs text-rose-800 mt-1">
                  Enjoy complete peace of mind with 100% money-back guarantee or free replacement on any authentic state craft or festival purchase within 7 days of delivery.
                </p>
              </div>

              {/* 3 Steps of Return */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-amber-900 font-bold mb-2">
                    1
                  </div>
                  <h5 className="font-bold text-slate-900">1-Click Request</h5>
                  <p className="text-slate-500 mt-1">
                    Select your order below and choose return or replacement reason.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-amber-900 font-bold mb-2">
                    2
                  </div>
                  <h5 className="font-bold text-slate-900">Free Doorstep Pickup</h5>
                  <p className="text-slate-500 mt-1">
                    Our logistics partner picks up the package right from your doorstep at zero cost.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-amber-900 font-bold mb-2">
                    3
                  </div>
                  <h5 className="font-bold text-slate-900">Instant Refund</h5>
                  <p className="text-slate-500 mt-1">
                    Refund is credited directly back to your original payment card or UPI immediately upon pickup.
                  </p>
                </div>
              </div>

              {/* Return Eligible Orders */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                <h4 className="text-sm font-bold text-slate-900 mb-3">
                  Initiate Return for Eligible Delivered Orders
                </h4>

                <div className="space-y-3">
                  {returnEligibleOrders.map((ord) => {
                const isReturnRequested = ord.status === 'Return Requested';
                return (<div key={ord.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-slate-200 p-3 text-xs">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-slate-900">{ord.orderNumber}</span>
                            <span className="text-slate-400">· Delivered {ord.deliveryDate}</span>
                          </div>
                          <p className="text-slate-600 mt-0.5">
                            {ord.items.map((i) => i.name).join(', ')}
                          </p>
                        </div>

                        {isReturnRequested ? (<div className="flex items-center gap-1.5 text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
                            <CheckCircle2 className="h-4 w-4"/>
                            <span>Pickup Scheduled (Refund in progress)</span>
                          </div>) : (<button onClick={() => handleConfirmReturn(ord.id)} className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700 shadow-xs">
                            Initiate Return / Refund &gt;
                          </button>)}
                      </div>);
            })}
                  {returnEligibleOrders.length === 0 && (<div className="flex flex-col items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-500">No delivered orders found for your guest session.</p>
                    <button type="button" onClick={() => setAccountActiveTab('orders')} className="rounded-full bg-amber-400 px-4 py-2 text-[10px] font-bold text-slate-950 hover:bg-amber-500">
                      View Your Orders
                    </button>
                  </div>)}
                </div>
              </div>
            </div>)}

          {/* ================= TAB 5: PAYMENT METHODS ================= */}
          {accountActiveTab === 'payments' && (<div className="space-y-5 max-w-3xl mx-auto">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Saved Payment Methods ({paymentMethods.length})
                  </h4>
                  <p className="text-xs text-slate-500">
                    Manage your cards, UPI IDs, and bank accounts for faster checkout.
                  </p>
                </div>
                {!isAddingPaymentMethod && (<button onClick={handleStartAddPaymentMethod} className="flex items-center gap-1.5 rounded-full bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-500 shadow-xs">
                    <Plus className="h-4 w-4"/>
                    <span>Add Payment Method</span>
                  </button>)}
              </div>

              <div className="grid gap-3 text-[10px] sm:grid-cols-3">
                <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center gap-2 text-slate-900">
                    <Smartphone className="h-4 w-4 text-cyan-700"/>
                    <h5 className="font-bold">UPI &amp; BHIM</h5>
                  </div>
                  <p className="mt-1 text-slate-500">Instant zero-fee checkout via Google Pay, PhonePe, or Paytm UPI.</p>
                </div>
                <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center gap-2 text-slate-900">
                    <CreditCard className="h-4 w-4 text-amber-600"/>
                    <h5 className="font-bold">Credit &amp; Debit Cards</h5>
                  </div>
                  <p className="mt-1 text-slate-500">10% instant discount on SBI Credit &amp; Debit Cards during the festival.</p>
                </div>
                <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center gap-2 text-slate-900">
                    <Building2 className="h-4 w-4 text-emerald-700"/>
                    <h5 className="font-bold">NetBanking &amp; COD</h5>
                  </div>
                  <p className="mt-1 text-slate-500">All major Indian banks and Cash on Delivery on eligible orders.</p>
                </div>
              </div>

              {/* Add / Edit Payment Method Form */}
              {isAddingPaymentMethod && (<form onSubmit={handleSavePaymentMethod} className="rounded-xl border-2 border-sky-400 bg-sky-50/40 p-5 shadow-md space-y-4">
                  <div className="flex items-center justify-between border-b pb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-900">
                      {editingPaymentMethodId ? 'Edit Payment Method' : 'Add New Payment Method'}
                    </span>
                    <button type="button" onClick={() => {
                    setIsAddingPaymentMethod(false);
                    setEditingPaymentMethodId(null);
                }} className="text-xs text-slate-500 hover:text-slate-800 underline">
                      Cancel
                    </button>
                  </div>

                  {paymentFormError && (<div className="rounded bg-rose-100 p-2 text-xs text-rose-800 flex items-center gap-1.5">
                      <AlertCircle className="h-4 w-4 shrink-0"/>
                      <span>{paymentFormError}</span>
                    </div>)}

                  {/* Payment Type Selection */}
                  <div>
                    <label className="text-xs font-semibold text-slate-700">Payment Type</label>
                    <div className="mt-2 flex gap-3">
                      <label className="flex items-center gap-2 text-xs cursor-pointer">
                        <input type="radio" name="paymentType" checked={paymentForm.type === 'card'} onChange={() => setPaymentForm({ ...paymentForm, type: 'card' })}/>
                        <CreditCard className="h-4 w-4 text-slate-600"/>
                        <span>Credit/Debit Card</span>
                      </label>
                      <label className="flex items-center gap-2 text-xs cursor-pointer">
                        <input type="radio" name="paymentType" checked={paymentForm.type === 'upi'} onChange={() => setPaymentForm({ ...paymentForm, type: 'upi' })}/>
                        <Smartphone className="h-4 w-4 text-slate-600"/>
                        <span>UPI</span>
                      </label>
                      <label className="flex items-center gap-2 text-xs cursor-pointer">
                        <input type="radio" name="paymentType" checked={paymentForm.type === 'netbanking'} onChange={() => setPaymentForm({ ...paymentForm, type: 'netbanking' })}/>
                        <Building2 className="h-4 w-4 text-slate-600"/>
                        <span>Net Banking</span>
                      </label>
                    </div>
                  </div>

                  {/* Card Details */}
                  {paymentForm.type === 'card' && (<div className="space-y-3">
                      <div>
                        <label className="text-xs font-semibold text-slate-700">Card Number *</label>
                        <input type="text" required value={paymentForm.cardNumber} onChange={(e) => setPaymentForm({ ...paymentForm, cardNumber: e.target.value })} placeholder="1234 5678 9012 3456" className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs font-mono focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:outline-none"/>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-semibold text-slate-700">Card Holder Name *</label>
                          <input type="text" required value={paymentForm.cardHolder} onChange={(e) => setPaymentForm({ ...paymentForm, cardHolder: e.target.value })} placeholder="Name on card" className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:outline-none"/>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-700">Expiry Date (MM/YY) *</label>
                          <input type="text" required value={paymentForm.cardExpiry} onChange={(e) => setPaymentForm({ ...paymentForm, cardExpiry: e.target.value })} placeholder="MM/YY" className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs font-mono focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:outline-none"/>
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-700">Card Type</label>
                        <select value={paymentForm.cardType} onChange={(e) => setPaymentForm({ ...paymentForm, cardType: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:outline-none">
                          <option value="visa">Visa</option>
                          <option value="mastercard">MasterCard</option>
                          <option value="rupay">RuPay</option>
                          <option value="amex">American Express</option>
                        </select>
                      </div>
                    </div>)}

                  {/* UPI Details */}
                  {paymentForm.type === 'upi' && (<div className="space-y-3">
                      <div>
                        <label className="text-xs font-semibold text-slate-700">UPI ID *</label>
                        <input type="text" required value={paymentForm.upiId} onChange={(e) => setPaymentForm({ ...paymentForm, upiId: e.target.value })} placeholder="yourname@okhdfcbank" className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:outline-none"/>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-700">UPI App</label>
                        <div className="mt-2 flex gap-2">
                          {['gpay', 'phonepe', 'paytm'].map((app) => (<label key={app} className="flex items-center gap-1.5 text-xs cursor-pointer">
                              <input type="radio" name="upiApp" checked={paymentForm.upiApp === app} onChange={() => setPaymentForm({ ...paymentForm, upiApp: app })}/>
                              <span className="capitalize">{app}</span>
                            </label>))}
                        </div>
                      </div>
                    </div>)}

                  {/* Net Banking Details */}
                  {paymentForm.type === 'netbanking' && (<div className="space-y-3">
                      <div>
                        <label className="text-xs font-semibold text-slate-700">Select Bank *</label>
                        <select value={paymentForm.bankName} onChange={(e) => setPaymentForm({ ...paymentForm, bankName: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:outline-none">
                          <option value="sbi">State Bank of India</option>
                          <option value="hdfc">HDFC Bank</option>
                          <option value="icici">ICICI Bank</option>
                          <option value="axis">Axis Bank</option>
                          <option value="kotak">Kotak Mahindra Bank</option>
                          <option value="pnb">Punjab National Bank</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-700">Account Last 4 Digits *</label>
                        <input type="text" required value={paymentForm.accountLast4} onChange={(e) => setPaymentForm({ ...paymentForm, accountLast4: e.target.value })} placeholder="1234" maxLength={4} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs font-mono focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:outline-none"/>
                      </div>
                    </div>)}

                  <div className="flex items-center gap-2 pt-2">
                    <label className="flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                      <input type="checkbox" checked={paymentForm.isDefault} onChange={(e) => setPaymentForm({ ...paymentForm, isDefault: e.target.checked })}/>
                      <span>Set as default payment method</span>
                    </label>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button type="submit" className="flex-1 rounded-lg bg-sky-500 py-2.5 text-xs font-bold text-white hover:bg-sky-600 shadow-xs">
                      {editingPaymentMethodId ? 'Update Payment Method' : 'Add Payment Method'}
                    </button>
                    <button type="button" onClick={() => {
                    setIsAddingPaymentMethod(false);
                    setEditingPaymentMethodId(null);
                }} className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100">
                      Cancel
                    </button>
                  </div>
                </form>)}

              {/* Payment Methods List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {paymentMethods.map((method) => (<div key={method.id} className="relative flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                    <div>
                      <div className="flex items-center justify-between pb-2">
                        <div className="flex items-center gap-2">
                          {method.type === 'card' && <CreditCard className="h-4 w-4 text-slate-600"/>}
                          {method.type === 'upi' && <Smartphone className="h-4 w-4 text-slate-600"/>}
                          {method.type === 'netbanking' && <Building2 className="h-4 w-4 text-slate-600"/>}
                          <span className="font-bold text-sm text-slate-900 capitalize">
                            {method.type === 'card' ? 'Credit/Debit Card' : method.type === 'upi' ? 'UPI' : 'Net Banking'}
                          </span>
                        </div>
                        {method.isDefault && (<span className="rounded bg-sky-50 px-2 py-0.5 text-[10px] font-bold text-sky-700 border border-sky-200">
                            Default
                          </span>)}
                      </div>

                      {method.type === 'card' && (<div className="space-y-1">
                          <p className="text-xs font-mono text-slate-900">•••• {method.cardNumber?.slice(-4)}</p>
                          <p className="text-xs text-slate-600">{method.cardHolder}</p>
                          <p className="text-xs text-slate-500">Expires: {method.cardExpiry}</p>
                        </div>)}

                      {method.type === 'upi' && (<div className="space-y-1">
                          <p className="text-xs font-mono text-slate-900">{method.upiId}</p>
                          <p className="text-xs text-slate-500 capitalize">{method.upiApp}</p>
                        </div>)}

                      {method.type === 'netbanking' && (<div className="space-y-1">
                          <p className="text-xs font-semibold text-slate-900 capitalize">{method.bankName}</p>
                          <p className="text-xs text-slate-600">Account ending in •••• {method.accountLast4}</p>
                        </div>)}
                    </div>

                    {/* Edit, Set Default, and Delete buttons */}
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                      <div className="flex items-center gap-3">
                        <button onClick={() => handleStartEditPaymentMethod(method)} className="flex items-center gap-1 font-bold text-sky-600 hover:text-sky-700">
                          <Edit2 className="h-3.5 w-3.5"/>
                          <span>Edit</span>
                        </button>

                        {!method.isDefault && (<button onClick={() => setDefaultPaymentMethod(method.id)} className="text-slate-600 hover:text-slate-900 underline">
                            Set as default
                          </button>)}
                      </div>

                      {paymentMethods.length > 1 && (<button onClick={() => deletePaymentMethod(method.id)} className="flex items-center gap-1 text-rose-600 hover:text-rose-700" title="Delete payment method">
                          <Trash2 className="h-3.5 w-3.5"/>
                          <span>Delete</span>
                        </button>)}
                    </div>
                  </div>))}
              </div>
            </div>)}
            </div>
          </div>
        </div>
    </section>);
};
