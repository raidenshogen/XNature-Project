import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import './Reserve.css'

function Reserve() {
  // State variables for form fields
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    country: '',
  });
  const [country, setCountry] = useState(''); // Default country
  const [price, setPrice] = useState('0000 DH'); // Default price
  const [formDataList, setFormDataList] = useState([]);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [isLoading, setIsLoading] = useState(false); // Loading state for form submission
  const [formSuccess, setFormSuccess] = useState(''); // Success message state
  const [reservations, setReservations] = useState([]); // Reservations from database
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Function to calculate price based on selected country
  const calculatePrice = (selectedCountry) => {
    switch (selectedCountry) {
      case 'China':
        return '5000 DH';
      case 'Croatia':
        return '7150 DH';
      case 'Norway':
        return '4800 DH';
      case 'Southeast Iceland':
        return '9000 DH';
      case 'usa':
        return '10000 DH';
      case 'Bolivia':
        return '12000 DH';
      default:
        return 'N/A';
    }
  };

  // Load existing reservations on component mount
  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/reservations');
      if (response.ok) {
        const data = await response.json();
        setReservations(data.reservations);
      } else {
        console.error('Failed to load reservations');
      }
    } catch (error) {
      console.error('Error loading reservations:', error);
    }
  };

  // Update price when country changes
  useEffect(() => {
    setPrice(calculatePrice(country));
    setFormData(prev => ({ ...prev, country, price: calculatePrice(country) }));
  }, [country]);
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const submitForm = async (e) => {
    e.preventDefault();
    setFormError('');
    setIsLoading(true);
    
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.country) {
      setFormError('Please fill in all required fields');
      setIsLoading(false);
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormError('Please enter a valid email address');
      setIsLoading(false);
      return;
    }
    
    try {
      // Save to MySQL database first
      const response = await fetch('http://localhost:5001/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          country: formData.country,
          price: price
        })
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Prepare email template parameters
        const templateParams = {
          to_name: `${formData.firstName} ${formData.lastName}`,
          from_name: 'Color Pik Travel',
          user_email: formData.email,
          destination: formData.country,
          price: price,
          message: `Thank you for reserving a trip to ${formData.country}. Your total price is ${price}.`
        };
        
        // Send email using EmailJS
        await emailjs.send(
          'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
          'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID
          templateParams
        );
        
        console.log('Email sent successfully!');
        
        // Reload reservations from database
        await loadReservations();
        
        // Form submission success
        setFormSubmitted(true);
        setFormSuccess('Your reservation has been confirmed! A confirmation email has been sent to your inbox.');
        
        // Reset form
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          country: '',
        });
        setCountry('');
      } else {
        setFormError(result.message || 'Failed to create reservation. Please try again.');
      }
    } catch (error) {
      console.error('Reservation failed:', error);
      setFormError('Failed to create reservation. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <>
    <div id="reserve" className="Rtitle">
     <h1>Reservation</h1>
</div>
<div className="reserve-form-container">
  {formSubmitted ? (
    <div className="reservation-success">
      <h3>Reservation Successful!</h3>
      {formError ? (
        <p className="form-error">{formError}</p>
      ) : (
        <p>{formSuccess || "Thank you for your reservation. A confirmation email has been sent to your email address."}</p>
      )}
      <p>We will contact you shortly with more details about your trip to {formDataList[formDataList.length - 1]?.country}.</p>
      <button 
        className="submit-btn" 
        onClick={() => {
          setFormSubmitted(false);
          setFormError('');
          setFormSuccess('');
        }}
      >
        Make Another Reservation
      </button>
    </div>
  ) : (
    <form className="form" onSubmit={submitForm}>
      <div className="form-group">
        <label htmlFor="fname">First Name:</label>
        <input
          type="text"
          id="fname"
          placeholder="Enter Your First Name"
          name="firstName"
          value={formData.firstName}
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="lname">Last Name:</label>
        <input
          type="text"
          id="lname"
          placeholder="Enter Your Last Name"
          name="lastName"
          value={formData.lastName}
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter Your Email"
          value={formData.email}
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="cty">Destination Country:</label>
        <select
          id="cty"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          name="country"
          required
        >
          <option value="">Select a destination</option>
          <option value="Croatia">Croatia</option>
          <option value="China">China</option>
          <option value="usa">USA</option>
          <option value="Norway">Norway</option>
          <option value="Southeast Iceland">Southeast Iceland</option>
          <option value="Bolivia">Bolivia</option>
        </select>
      </div>

      {country && (
        <div className="price-display">
          <label>Total Price:</label>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#90ee90' }}>
            {price}
          </div>
        </div>
      )}

      {formError && <div className="form-error">{formError}</div>}
      
      <button 
        type="submit" 
        className="submit-btn" 
        disabled={loading}
      >
        {loading ? 'Processing...' : 'Reserve Now'}
      </button>
    </form>
  )}
</div>

{reservations.length > 0 && (
  <div className="reservations-table-container">
    <h2>Your Reservations</h2>
    <table className="reservations-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Email</th>
          <th>Country</th>
          <th>Price</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
              {reservations.map((reservation, index) => (
                <tr key={index}>
                  <td>{reservation.id}</td>
                  <td>{reservation.first_name}</td>
                  <td>{reservation.last_name}</td>
                  <td>{reservation.email}</td>
                  <td>{reservation.country}</td>
                  <td>{reservation.price}</td>
                  <td>{new Date(reservation.reservation_date).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
    </table>
  </div>
)}

</>  
  );
  
}

export default Reserve;