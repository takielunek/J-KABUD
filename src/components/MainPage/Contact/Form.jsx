import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Form = () => {
  const form = useRef();
  const [status, setStatus] = useState(null); 

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_w8dvxgs", "template_2040ulk", form.current, {
        publicKey: "h-88CYxcdOs0ZqeSd",
      })
      .then(
        () => {
          console.log("SUCCESS!");
          setStatus("success");
          form.current.reset(); 
        },
        (error) => {
          console.log("FAILED...", error.text);
          setStatus("error"); 
        }
      );
  };

  const forms =
    "border border-navy hover:border-green focus:border-greenHover p-2 rounded-none focus:outline-none";

  return (
    <form
      ref={form}
      onSubmit={sendEmail}
      className="flex flex-col gap-4 max-w-md text-[14px] sm:text-[16px]"
    >
      <input
        name="name"
        type="text"
        placeholder="Imię"
        className={forms}
        required
      />
      <input
        name="phone"
        type="tel"
        placeholder="Numer telefonu"
        className={forms}
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Adres e-mail"
        className={forms}
        required
      />
      <textarea
        name="message"
        placeholder="Treść wiadomości"
        className={`${forms} h-[150px]`}
        required
      ></textarea>

      <label className="flex flex-row items-start">
        <input type="checkbox" required className="mr-2 mt-[2px] xs:mt-[6px]" />
        <p className="text-[11px] sm:text-[16px]">
          Wyrażam zgodę na przetwarzanie moich danych osobowych zgodnie z
          Polityką prywatności.
        </p>
      </label>

      <button
        type="submit"
        className="bg-green hover:bg-greenHover text-white py-2"
      >
        Wyślij wiadomość
      </button>

      {status === "success" && (
        <p className="text-green font-bold text-center mt-[20px]">
          Dziękujemy za wiadomość!
        </p>
      )}
      {status === "error" && (
        <p className="text-red font-bold text-center mt-[20px]">
          Coś poszło nie tak. Spróbuj ponownie później.
        </p>
      )}
    </form>
  );
};

export default Form;
