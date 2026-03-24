'use client';

import { useState } from 'react';
import { Mail } from 'lucide-react';

interface AddressFormProps {
  onSubmit: (data: AddressFormData) => void;
  loading?: boolean;
  variant?: 'compact' | 'full';
}

export interface AddressFormData {
  address: string;
  city: string;
  state: string;
  zip: string;
  email: string;
}

export default function AddressForm({
  onSubmit,
  loading = false,
  variant = 'full',
}: AddressFormProps) {
  const [formData, setFormData] = useState<AddressFormData>({
    address: '',
    city: '',
    state: '',
    zip: '',
    email: '',
  });

  const [errors, setErrors] = useState<Partial<AddressFormData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<AddressFormData> = {};

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }
    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }
    if (!formData.state.trim()) {
      newErrors.state = 'State is required';
    }
    if (!formData.zip.trim()) {
      newErrors.zip = 'ZIP code is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Valid email is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name as keyof AddressFormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  if (variant === 'compact') {
    return (
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          name="email"
          placeholder="your@email.com"
          value={formData.email}
          onChange={handleChange}
          className="input-field flex-1 text-sm"
          required
          disabled={loading}
        />
        <button
          type="submit"
          className="btn-primary text-sm whitespace-nowrap disabled:opacity-50"
          disabled={loading}
        >
          {loading ? 'Generating...' : 'Get Report'}
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-storscale-text mb-2">
          Facility Address
        </label>
        <input
          type="text"
          name="address"
          placeholder="123 Storage Lane"
          value={formData.address}
          onChange={handleChange}
          className={`input-field ${errors.address ? 'border-red-500' : ''}`}
          disabled={loading}
        />
        {errors.address && (
          <p className="text-red-500 text-sm mt-1">{errors.address}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-storscale-text mb-2">
            City
          </label>
          <input
            type="text"
            name="city"
            placeholder="Springfield"
            value={formData.city}
            onChange={handleChange}
            className={`input-field ${errors.city ? 'border-red-500' : ''}`}
            disabled={loading}
          />
          {errors.city && (
            <p className="text-red-500 text-sm mt-1">{errors.city}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-storscale-text mb-2">
            State
          </label>
          <select
            name="state"
            value={formData.state}
            onChange={handleChange}
            className={`select-field ${errors.state ? 'border-red-500' : ''}`}
            disabled={loading}
          >
            <option value="">Select State</option>
            <option value="AL">Alabama</option>
            <option value="AK">Alaska</option>
            <option value="AZ">Arizona</option>
            <option value="AR">Arkansas</option>
            <option value="CA">California</option>
            <option value="CO">Colorado</option>
            <option value="CT">Connecticut</option>
            <option value="DE">Delaware</option>
            <option value="FL">Florida</option>
            <option value="GA">Georgia</option>
            <option value="HI">Hawaii</option>
            <option value="ID">Idaho</option>
            <option value="IL">Illinois</option>
            <option value="IN">Indiana</option>
            <option value="IA">Iowa</option>
            <option value="KS">Kansas</option>
            <option value="KY">Kentucky</option>
            <option value="LA">Louisiana</option>
            <option value="ME">Maine</option>
            <option value="MD">Maryland</option>
            <option value="MA">Massachusetts</option>
            <option value="MI">Michigan</option>
            <option value="MN">Minnesota</option>
            <option value="MS">Mississippi</option>
            <option value="MO">Missouri</option>
            <option value="MT">Montana</option>
            <option value="NE">Nebraska</option>
            <option value="NV">Nevada</option>
            <option value="NH">New Hampshire</option>
            <option value="NJ">New Jersey</option>
            <option value="NM">New Mexico</option>
            <option value="NY">New York</option>
            <option value="NC">North Carolina</option>
            <option value="ND">North Dakota</option>
            <option value="OH">Ohio</option>
            <option value="OK">Oklahoma</option>
            <option value="OR">Oregon</option>
            <option value="PA">Pennsylvania</option>
            <option value="RI">Rhode Island</option>
            <option value="SC">South Carolina</option>
            <option value="SD">South Dakota</option>
            <option value="TN">Tennessee</option>
            <option value="TX">Texas</option>
            <option value="UT">Utah</option>
            <option value="VT">Vermont</option>
            <option value="VA">Virginia</option>
            <option value="WA">Washington</option>
            <option value="WV">West Virginia</option>
            <option value="WI">Wisconsin</option>
            <option value="WY">Wyoming</option>
          </select>
          {errors.state && (
            <p className="text-red-500 text-sm mt-1">{errors.state}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-storscale-text mb-2">
          ZIP Code
        </label>
        <input
          type="text"
          name="zip"
          placeholder="12345"
          value={formData.zip}
          onChange={handleChange}
          className={`input-field ${errors.zip ? 'border-red-500' : ''}`}
          disabled={loading}
        />
        {errors.zip && (
          <p className="text-red-500 text-sm mt-1">{errors.zip}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-storscale-text mb-2">
          Email Address
        </label>
        <div className="relative">
          <Mail
            size={18}
            className="absolute left-3 top-3 text-storscale-muted"
          />
          <input
            type="email"
            name="email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={handleChange}
            className={`input-field pl-10 ${errors.email ? 'border-red-500' : ''}`}
            disabled={loading}
          />
        </div>
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email}</p>
        )}
      </div>

      <button
        type="submit"
        className="btn-primary w-full disabled:opacity-50"
        disabled={loading}
      >
        {loading ? 'Generating Report...' : 'Get Revenue Intelligence Report'}
      </button>
    </form>
  );
}
