import React from 'react'

const contact = () => {

  async function handleSubmit(event) {
          event.preventDefault();
          const formData = new FormData(event.target);

          formData.append("access_key", "a7422f24-e091-4dd6-81fc-4425ccb86410");

          const object = Object.fromEntries(formData);
          const json = JSON.stringify(object);

          const response = await fetch("https://api.web3forms.com/submit", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
              },
              body: json
          });
          const result = await response.json();
          if (result.success) {
              console.log(result);
          }
      }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="bg-[#403d53] backdrop-blur-md rounded-2xl shadow-xl p-8 w-full max-w-md flex flex-col gap-6 z-10">
        <h2 className="text-3xl text-[#ceec1f] font-bold text-center mb-2 bg-clip-text">
          Contact Me!
        </h2>
        <div className="flex flex-col gap-2">
          <label className="text-[#ceec1f] font-semibold">Full Name</label>
          <input
            type="text"
            className="rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#e9b384] bg-gradient-to-r from-[#7d2f72] to-[#f2825d] placeholder:text-gray-400"
            placeholder="Enter your name"
            name="name"
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-[#ceec1f] font-semibold">Email Address</label>
          <input
            type="email"
            className="rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#e9b384] bg-gradient-to-r from-[#7d2f72] to-[#f2825d] placeholder:text-gray-400"
            placeholder="Enter your email"
            name="email"
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-[#ceec1f] font-semibold">Message</label>
          <textarea
            className="rounded-lg border px-4 py-2 min-h-[100px] focus:outline-none focus:ring-2 focus:ring-[#e9b384] bg-gradient-to-r from-[#7d2f72] to-[#f2825d] placeholder:text-gray-400 resize-none"
            placeholder="Enter your message"
            name="message"
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="mt-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#7d2f72] to-[#f2825d] text-[#3a3a3a] font-bold shadow hover:from-[#f2f5d5] hover:to-[#e9b384] hover:text-[#7c6a0a] transition-all duration-200 ease-in-out tracking-wide text-lg"
        >
          Send Message
        </button>
      </form>
    </section>
  )
}

export default contact