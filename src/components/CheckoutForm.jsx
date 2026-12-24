import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addOrder } from "../features/orders/ordersSlice";
import { clearCart } from "../features/cart/cartSlice";
import { addAddress } from "../features/addresses/addressesSlice";
import { formatPrice } from "../utils/format";

const initialForm = {
  name: "",
  email: "",
  address: "",
  country: "",
  phone: "",
  savedAddressId: ""
};

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  else if (values.name.trim().length < 3) errors.name = "Name must be at least 3 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email address.";
  if (!values.address.trim()) errors.address = "Address is required.";
  if (!values.country.trim()) errors.country = "Country is required.";
  if (!/^\d{10}$/.test(values.phone)) errors.phone = "Phone number must contain exactly 10 digits.";
  return errors;
}

export default function CheckoutForm({ onClose, onSuccess }) {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);
  const addresses = useSelector((state) => state.addresses.items);
  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [saveAddress, setSaveAddress] = useState(false);

  const update = (event) => {
    const { name, value } = event.target;
    if (name === "savedAddressId") {
      const selected = addresses.find((item) => item.id === value);
      if (selected) {
        setValues((current) => ({
          ...current,
          savedAddressId: value,
          address: selected.address,
          country: selected.country
        }));
      } else {
        setValues((current) => ({ ...current, savedAddressId: "" }));
      }
      return;
    }
    setValues((current) => ({ ...current, [name]: value }));
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const customerDetails = {
      name: values.name.trim(),
      email: values.email.trim(),
      address: values.address.trim(),
      country: values.country.trim(),
      phone: values.phone
    };

    if (saveAddress) {
      dispatch(addAddress({
        id: crypto.randomUUID(),
        name: customerDetails.name,
        address: customerDetails.address,
        country: customerDetails.country,
        phone: customerDetails.phone
      }));
    }

    dispatch(addOrder({
      id: `ORD-${Date.now()}`,
      customerDetails,
      products: cart.map(({ id, title, price, quantity, image }) => ({ id, title, price, quantity, image })),
      totalAmount: total,
      orderDate: new Date().toISOString()
    }));
    dispatch(clearCart());
    onSuccess();
  };

  return (
    <div className="fixed inset-0 z-100 grid place-items-center overflow-y-auto bg-black/45 p-5" role="presentation">
      <div className="max-h-[calc(100vh-40px)] w-full max-w-[650px] overflow-y-auto border border-gray-400 bg-white p-6" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
        <div className="mb-3 flex items-start justify-between">
          <div>
            <span className="block text-xs text-gray-500">SECURE CHECKOUT</span>
            <h2 id="checkout-title" className="text-3xl text-gray-800">Delivery details</h2>
          </div>
          <button className="text-xl leading-none" onClick={onClose} aria-label="Close">×</button>
        </div>
        <form onSubmit={submit} noValidate>
          {addresses.length > 0 && (
            <div className="mb-3">
              <label className="mb-1 block text-sm">Use a saved address</label>
              <select className="w-full rounded border border-gray-400 p-2 text-sm" name="savedAddressId" value={values.savedAddressId} onChange={update}>
                <option value="">Enter a new address</option>
                {addresses.map((item) => <option key={item.id} value={item.id}>{item.name} — {item.address}</option>)}
              </select>
            </div>
          )}
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm">Name</label>
              <input className={`w-full rounded border p-2 text-sm ${errors.name ? "border-red-600" : "border-gray-400"}`} name="name" value={values.name} onChange={update} />
              {errors.name && <div className="text-xs text-red-600">{errors.name}</div>}
            </div>
            <div>
              <label className="mb-1 block text-sm">Email</label>
              <input type="email" className={`w-full rounded border p-2 text-sm ${errors.email ? "border-red-600" : "border-gray-400"}`} name="email" value={values.email} onChange={update} />
              {errors.email && <div className="text-xs text-red-600">{errors.email}</div>}
            </div>
            <div className="md:col-span-2">
              <label className="mb-1 block text-sm">Address</label>
              <textarea rows="2" className={`w-full rounded border p-2 text-sm ${errors.address ? "border-red-600" : "border-gray-400"}`} name="address" value={values.address} onChange={update} />
              {errors.address && <div className="text-xs text-red-600">{errors.address}</div>}
            </div>
            <div>
              <label className="mb-1 block text-sm">Country</label>
              <input className={`w-full rounded border p-2 text-sm ${errors.country ? "border-red-600" : "border-gray-400"}`} name="country" value={values.country} onChange={update} />
              {errors.country && <div className="text-xs text-red-600">{errors.country}</div>}
            </div>
            <div>
              <label className="mb-1 block text-sm">Phone number</label>
              <input inputMode="numeric" maxLength="10" className={`w-full rounded border p-2 text-sm ${errors.phone ? "border-red-600" : "border-gray-400"}`} name="phone" value={values.phone} onChange={update} />
              {errors.phone && <div className="text-xs text-red-600">{errors.phone}</div>}
            </div>
          </div>
          <label className="mt-3 flex items-center gap-2 text-sm text-gray-600">
            <input type="checkbox" checked={saveAddress} onChange={(event) => setSaveAddress(event.target.checked)} />
            Save this address for future orders
          </label>
          <div className="mt-4 flex justify-between border-t border-gray-300 pt-3 text-sm">
            <span>Order total</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          <div className="mt-4 flex gap-2">
            <button type="button" className="flex-1 rounded border border-gray-400 px-3 py-2" onClick={onClose}>Cancel</button>
            <button type="submit" className="flex-1 rounded bg-black px-3 py-2 text-white">Place order</button>
          </div>
        </form>
      </div>
    </div>
  );
}
