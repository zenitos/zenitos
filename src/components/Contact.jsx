import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { emailConfig } from './EmailConfig';

const Contact = () => {
    const formRef = useRef();
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', message: '' });

        // EmailJS Service Credentials from Environment Variables
        const serviceId = emailConfig.VITE_EMAILJS_SERVICE_ID;
        const templateId = emailConfig.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = emailConfig.VITE_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            setStatus({ type: 'error', message: 'Email service not configured. Please contact support.' });
            setLoading(false);
            return;
        }

        emailjs.send(
            serviceId,
            templateId,
            {
                from_name: formData.name,
                from_email: formData.email,
                message: formData.message,
                to_email: 'zenitosoftwareservices@gmail.com'
            },
            publicKey
        )
            .then(() => {
                setLoading(false);
                setStatus({ type: 'success', message: 'Thank you. We will get back to you shortly.' });
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setStatus({ type: '', message: '' }), 5000);
            }, (error) => {
                setLoading(false);
                console.error('EmailJS Error:', error);
                setStatus({ type: 'error', message: 'Something went wrong. Please try again later.' });
            });
    };

    return (
        <section id="contact" className="relative z-10 py-24">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="glass-card rounded-[2.5rem] p-8 md:p-14 border border-white/10 relative overflow-hidden">
                    {/* Decorative glow */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-violet-500 to-transparent opacity-50"></div>

                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Let's build the future.</h2>
                        <p className="text-slate-400">Tell us about your project or idea.</p>
                    </div>

                    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="relative group">
                                <input
                                    type="text"
                                    id="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="block py-4 px-0 w-full text-white bg-transparent border-0 border-b-2 border-slate-700 appearance-none focus:outline-none focus:ring-0 focus:border-violet-500 peer"
                                />
                                <label htmlFor="name" className="peer-focus:font-medium absolute text-sm text-slate-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-violet-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Your Name</label>
                            </div>
                            <div className="relative group">
                                <input
                                    type="email"
                                    id="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="block py-4 px-0 w-full text-white bg-transparent border-0 border-b-2 border-slate-700 appearance-none focus:outline-none focus:ring-0 focus:border-violet-500 peer"
                                />
                                <label htmlFor="email" className="peer-focus:font-medium absolute text-sm text-slate-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-violet-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Email Address</label>
                            </div>
                        </div>
                        <div className="relative group mt-6">
                            <textarea
                                id="message"
                                rows="4"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                className="block py-4 px-0 w-full text-white bg-transparent border-0 border-b-2 border-slate-700 appearance-none focus:outline-none focus:ring-0 focus:border-violet-500 peer"
                            ></textarea>
                            <label htmlFor="message" className="peer-focus:font-medium absolute text-sm text-slate-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-violet-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Project Details</label>
                        </div>

                        {status.message && (
                            <div className={`text-center p-3 rounded-lg ${status.type === 'error' ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}`}>
                                {status.message}
                            </div>
                        )}

                        <div className="text-center mt-12">
                            <button
                                type="submit"
                                disabled={loading}
                                className="inline-flex items-center justify-center px-10 py-4 text-base font-bold text-white transition-all duration-200 bg-gradient-to-r from-violet-600 to-cyan-600 rounded-full hover:shadow-lg hover:shadow-violet-500/30 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Sending...' : 'Send Message'}
                                {!loading && (
                                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
