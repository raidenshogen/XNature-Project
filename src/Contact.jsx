import React, { useState } from 'react'
import './Contact.css'

function Contact() {
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    submitting: false,
    info: { error: false, msg: null }
  });

  const [inputs, setInputs] = useState({
    fname: '',
    lname: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleServerResponse = (ok, msg) => {
    if (ok) {
      setFormStatus({
        submitted: true,
        submitting: false,
        info: { error: false, msg: msg }
      });
      // Reset form fields after successful submission
      setInputs({
        fname: '',
        lname: '',
        email: '',
        phone: '',
        message: ''
      });
    } else {
      setFormStatus({
        submitted: false,
        submitting: false,
        info: { error: true, msg: msg }
      });
    }
  };

  const handleOnChange = e => {
    e.persist();
    setInputs(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    setFormStatus(prev => ({
      ...prev,
      submitted: false,
      info: { error: false, msg: null }
    }));
  };

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    setFormStatus(prevState => ({ ...prevState, submitting: true }));
    
    // Basic validation
    if (!inputs.fname || !inputs.lname || !inputs.email || !inputs.message) {
      handleServerResponse(false, 'Please fill in all required fields.');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(inputs.email)) {
      handleServerResponse(false, 'Please enter a valid email address.');
      return;
    }

    try {
      // Save to backend database first
      const response = await fetch('http://localhost:5001/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(inputs)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Send email using EmailJS
        const emailjs = await import('emailjs-com');
        emailjs.send('service_6x1u8ws', 'template_3r7u9zn', inputs)
          .then(() => {
            handleServerResponse(true, 'Thank you for your message! We will get back to you soon.');
          })
          .catch(() => {
            handleServerResponse(true, 'Message saved but email failed. We will still receive your message.');
          });
      } else {
        handleServerResponse(false, result.message || 'Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Contact form submission failed:', error);
      handleServerResponse(false, 'Failed to send message. Please try again.');
    }
  };

  return (
    <>
    <div id="contact" className='Ctitle'>
      <h1>Contact</h1>
    </div>
    <p className='p'>We'd love to hear from you! Fill out the form below.</p>
    <div className='Contact'>
      <div className='Cimg'></div>
      {formStatus.submitted ? (
        <div className="form-success-message">
          <h3>Thank you!</h3>
          <p>{formStatus.info.msg}</p>
          <button 
            className="btn" 
            onClick={() => setFormStatus({submitted: false, submitting: false, info: { error: false, msg: null }})}
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleOnSubmit}>
          <div className="form-group">
            <label htmlFor="fname" className='label'>First Name:</label>
            <input 
              type="text" 
              id="fname" 
              name="fname" 
              className='input' 
              value={inputs.fname}
              onChange={handleOnChange}
              placeholder="Your first name"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="lname" className='label'>Last Name:</label>
            <input 
              type="text" 
              id="lname" 
              name="lname" 
              className='input' 
              value={inputs.lname}
              onChange={handleOnChange}
              placeholder="Your last name"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email" className='label'>Email:</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              className='input' 
              value={inputs.email}
              onChange={handleOnChange}
              placeholder="your.email@example.com"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="phone" className='label'>Phone:</label>
            <input 
              type="tel" 
              id="phone" 
              name="phone" 
              className='input' 
              value={inputs.phone}
              onChange={handleOnChange}
              placeholder="Your phone number"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="message" className='label'>Message:</label>
            <textarea 
              id="message" 
              name="message" 
              rows="5" 
              className='input' 
              value={inputs.message}
              onChange={handleOnChange}
              placeholder="Write your message here..."
              required
            ></textarea>
          </div>
          
          <button 
            type="submit" 
            className='btn' 
            disabled={formStatus.submitting}
          >
            {formStatus.submitting ? 'Sending...' : 'Send Message'}
          </button>
          
          {formStatus.info.error && (
            <div className="error-message">
              <p>{formStatus.info.msg}</p>
            </div>
          )}
        </form>
      )}
    </div>
    </>
  )
}

export default Contact