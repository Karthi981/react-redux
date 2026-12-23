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
    <div className="modal-backdrop-custom" role="presentation">
      <div className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div>
            <span className="eyebrow">SECURE CHECKOUT</span>
            <h2 id="checkout-title" className="section-title mb-0">Delivery details</h2>
          </div>
          <button className="btn-close" onClick={onClose} aria-label="Close" />
        </div>
        <form onSubmit={submit} noValidate>
          {addresses.length > 0 && (
            <div className="mb-3">
              <label className="form-label">Use a saved address</label>
              <select className="form-select" name="savedAddressId" value={values.savedAddressId} onChange={update}>
                <option value="">Enter a new address</option>
                {addresses.map((item) => <option key={item.id} value={item.id}>{item.name} — {item.address}</option>)}
              </select>
            </div>
          )}
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Name</label>
              <input className={`form-control ${errors.name ? "is-invalid" : ""}`} name="name" value={values.name} onChange={update} />
              {errors.name && <div className="invalid-feedback">{errors.name}</div>}
            </div>
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input type="email" className={`form-control ${errors.email ? "is-invalid" : ""}`} name="email" value={values.email} onChange={update} />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>
            <div className="col-12">
              <label className="form-label">Address</label>
              <textarea rows="2" className={`form-control ${errors.address ? "is-invalid" : ""}`} name="address" value={values.address} onChange={update} />
              {errors.address && <div className="invalid-feedback">{errors.address}</div>}
            </div>
            <div className="col-md-6">
              <label className="form-label">Country</label>
              <input className={`form-control ${errors.country ? "is-invalid" : ""}`} name="country" value={values.country} onChange={update} />
              {errors.country && <div className="invalid-feedback">{errors.country}</div>}
            </div>
            <div className="col-md-6">
              <label className="form-label">Phone number</label>
              <input inputMode="numeric" maxLength="10" className={`form-control ${errors.phone ? "is-invalid" : ""}`} name="phone" value={values.phone} onChange={update} />
              {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
            </div>
          </div>
          <label className="save-address-option mt-3">
            <input type="checkbox" checked={saveAddress} onChange={(event) => setSaveAddress(event.target.checked)} />
            Save this address for future orders
          </label>
          <div className="checkout-total">
            <span>Order total</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          <div className="d-flex gap-2 mt-4">
            <button type="button" className="btn btn-outline-secondary flex-fill" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-dark flex-fill">Place order</button>
          </div>
        </form>
      </div>
    </div>
  );
}
