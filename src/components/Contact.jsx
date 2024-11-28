import React from 'react';
import { useForm, ValidationError } from '@formspree/react';

function ContactForm() {
  const [state, handleSubmit] = useForm("xqakyddd");
  if (state.succeeded) {
      return <p>Thanks for joining!</p>;
  }
  return (
        <div className="flex flex-col justify-center md:h-auto bg-slate-800 m-1 mt-0 md:m-8 p-2 md:p-8 rounded-lg">
          <h1 className=" text-2xl md:text-4xl font-extrabold text-gray-400 mb-6">
            Let's Connect
          </h1>
          <p className="text-gray-300 mb-8 xl:text-xl">
            Feel free to reach out for collaborations, inquiries, or just a friendly chat. I'm always open to new opportunities and ideas.
          </p>
          <form
            action="https://formspree.io/f/xqakyddd" // Replace {your-endpoint} with your Formspree endpoint
            method="POST"
            className="space-y-2 md:space-y-6"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm xl:text-xl font-medium text-gray-700"
              >
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="mt-1 block w-full border-0 border-b-2 border-gray-300 focus:ring-0 focus:border-gray-800 text-gray-900 sm:text-sm xl:text-xl"
                placeholder="Your Name"
                required
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm xl:text-xl font-medium text-gray-700"
              >
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="mt-1 block w-full border-0 border-b-2 border-gray-400 focus:ring-0 focus:border-gray-800 text-gray-900 sm:text-sm xl:text-xl"
                placeholder="Your Email address"
                required
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm xl:text-2xl font-medium text-gray-700"
              >
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                className="mt-1 block w-full border-0 border-b-2 border-gray-300 focus:ring-0 focus:border-gray-800 text-gray-900 sm:text-sm xl:text-xl"
                placeholder="Write your message here..."
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-6 bg-gray-900 text-gray-300 text-sm xl:text-xl font-medium uppercase tracking-wide rounded-lg shadow-md hover:bg-gray-700 transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
  );
}

export default ContactForm;