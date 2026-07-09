import React, { useState } from 'react';

const Contact = ({ isActive, isBack, mobileNavOpen }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate sending message
    if (formData.name && (formData.email || formData.phone) && formData.message) {
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      // Clear success message after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }
  };

  const contactItems = [
    {
      title: 'Call on',
      value: '+91 97879 06272',
      icon: 'fa-solid fa-mobile-screen-button'
    },
    {
      title: 'Location',
      value: 'No.7, Rangasamy Colony, Ramamoorthi Road, Selvapuram, Coimbatore, Tamil Nadu',
      icon: 'fa-solid fa-location-dot'
    },
    {
      title: 'Email',
      value: 'faizalmohammed9787@gmail.com',
      icon: 'fa-solid fa-envelope'
    }
  ];

  return (
    <div 
      className={`contact section ${isActive ? 'active' : ''} ${isBack ? 'back-section' : ''} ${mobileNavOpen ? 'open' : ''}`} 
      id="contact"
    >
      <div className="container">
        <div className="row">
          <div className="section-title padd-15">
            <h2>Contact Me</h2>
          </div>           
        </div>
        
        <h3 className="contact-title padd-15">Have Any Questions?</h3>
        <h4 className="contact-sub-title padd-15">I'M AT YOUR SERVICE</h4>
        
        <div className="row">
          {contactItems.map((item, index) => (
            <div className="contact-info-item padd-15" key={index}>
              <div className="icon">
                <i className={item.icon}></i>
              </div>
              <h4>{item.title}</h4>
              <p>{item.value}</p>
            </div>
          ))}
        </div>
        
        <h3 className="contact-title padd-15">SEND ME AN EMAIL</h3>
        <h4 className="contact-sub-title padd-15">I'M VERY RESPONSIVE TO MESSAGES</h4>
        
        {/* Contact Form */}
        <div className="row">
          <form className="contact-form padd-15" onSubmit={handleSubmit}>
            <div className="row">
              <div className="form-item col-6 padd-15">
                <div className="form-group">
                  <input 
                    type="text" 
                    name="name"
                    className="form-control" 
                    placeholder="Name" 
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-item col-6 padd-15">
                <div className="form-group">
                  <input 
                    type="email" 
                    name="email"
                    className="form-control" 
                    placeholder="Email" 
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
            </div>
            
            <div className="row">
              <div className="form-item col-6 padd-15">
                <div className="form-group">
                  <input 
                    type="tel" 
                    name="phone"
                    className="form-control" 
                    placeholder="Phone Number" 
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="form-item col-6 padd-15">
                <div className="form-group">
                  <input 
                    type="text" 
                    name="subject"
                    className="form-control" 
                    placeholder="Subject" 
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
            </div>
            
            <div className="row">
              <div className="form-item col-12 padd-15">
                <div className="form-group">
                  <textarea 
                    name="message" 
                    className="form-control" 
                    placeholder="Message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                </div>
              </div>
            </div>
            
            <div className="row">
              <div className="form-item col-12 padd-15">
                <button type="submit" className="btn">Send Message</button>
              </div>
            </div>

            {isSuccess && (
              <div className="contact-success-msg">
                Message sent successfully! Thank you for reaching out, Mohammed Faizal will get back to you shortly.
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
