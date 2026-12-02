"use client";
import { contactEmail, githubProfile } from "@/data/contact";
import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { useRef, useState } from "react";

const ContactPage = () => {
  const t = useTranslations("Contact");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const text = t("title");

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    setError(false);
    setSuccess(false);

    import("@emailjs/browser")
      .then(({ default: emailjs }) =>
        emailjs.sendForm(
          process.env.NEXT_PUBLIC_SERVICE_ID,
          process.env.NEXT_PUBLIC_TEMPLATE_ID,
          form.current,
          process.env.NEXT_PUBLIC_PUBLIC_KEY,
        ),
      )
      .then(
        () => {
          setSuccess(true);
          form.current.reset();
        },
        () => {
          setError(true);
        },
      );
  };

  return (
    <motion.div
      className="h-[calc(100vh-6rem)]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="flex h-full flex-col px-4 sm:px-8 md:px-12 lg:flex-row lg:px-20 xl:px-48">
        {/* TEXT CONTAINER */}
        <div className="flex h-1/3 flex-col items-center justify-center gap-6 lg:h-[calc(100vh-6rem)] lg:w-1/2">
          {/* Section Label */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-4"
          >
            <div className="h-px w-12 bg-gray-400 dark:bg-gray-600" />
            <span className="text-sm uppercase tracking-[0.3em] text-gray-500 dark:text-gray-400">
              {t("label")}
            </span>
            <div className="h-px w-12 bg-gray-400 dark:bg-gray-600" />
          </motion.div>

          {/* Animated Title */}
          <div className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">
            <div>
              {text.split("").map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 0 }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.1,
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col gap-3 text-sm text-gray-500 dark:text-gray-400"
          >
            <div className="flex items-center gap-2">
              <span>{contactEmail}</span>
            </div>
            <div className="flex items-center gap-2">
              <span>{githubProfile.replace("https://", "")}</span>
            </div>
          </motion.div>
        </div>

        {/* FORM CONTAINER */}
        <form
          onSubmit={sendEmail}
          ref={form}
          className="glass flex h-2/3 flex-col justify-center gap-6 rounded-2xl p-6 text-base dark:text-white sm:gap-8 sm:p-8 sm:text-lg md:p-12 md:text-xl lg:h-full lg:w-1/2 lg:p-16 xl:p-20"
        >
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="font-medium"
          >
            {t("salutation")}
          </motion.span>
          <motion.textarea
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            rows={6}
            className="min-h-[80px] resize-none border-b-2 border-b-gray-300 bg-transparent outline-none transition-colors duration-300 focus:border-b-purple-500 dark:border-b-gray-600"
            name="user_message"
            placeholder={t("messagePlaceholder")}
            aria-label={t("messageLabel")}
          />
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="font-medium"
          >
            {t("emailLabel")}
          </motion.span>
          <motion.input
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            name="user_email"
            type="email"
            placeholder={t("emailPlaceholder")}
            aria-label={t("emailLabel")}
            className="border-b-2 border-b-gray-300 bg-transparent py-2 outline-none transition-colors duration-300 focus:border-b-purple-500 dark:border-b-gray-600"
          />
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="font-medium"
          >
            {t("regards")}
          </motion.span>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-full bg-black p-4 font-semibold text-white transition-all duration-300 hover:shadow-xl dark:bg-white dark:text-black"
          >
            {t("send")}
          </motion.button>
          {success && (
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center font-semibold text-green-500"
            >
              {t("sent")}
            </motion.span>
          )}
          {error && (
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center font-semibold text-red-500"
            >
              {t("error")}
            </motion.span>
          )}
        </form>
      </div>
    </motion.div>
  );
};

export default ContactPage;
