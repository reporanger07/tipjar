"use client";

import React, { useEffect, useState } from "react";
import Script from "next/script";
import { useSession } from "next-auth/react";
import { initiate } from "@/actions/useractions";
import { fetchuser, fetchpayments } from "@/actions/useractions";
const PaymentPage = ({ username }) => {
  const { data: session } = useSession();

  const [paymentform, setPaymentForm] = useState({
    name: "",
    message: "",
    amount: "",
  });
  const [currentUser, setcurrentUser] = useState({});
  const [payments, setPayments] = useState({});

  useEffect(() => {
    getData();
  }, []);

  const handleChange = (e) => {
    setPaymentForm({ ...paymentform, [e.target.name]: e.target.value });
  };

  const getData = async (params) => {
    let u = await fetchuser(username);
    setcurrentUser(u);
    let dbpayments = await fetchpayments(username);
    setPayments(dbpayments);
    console.log("Client log:", u, dbpayments);
  };

  const pay = async (amount) => {
    // get the order id from backend
    let { id: orderId } = await initiate(
      amount,
      session?.user?.name,
      paymentform
    );

    const options = {
      key: process.env.NEXT_PUBLIC_KEY_ID,
      amount: amount * 100, // in paise
      currency: "INR",
      name: "TipJar",
      description: "Test Transaction",
      image: "https://example.com/your_logo",
      order_id: orderId,
      callback_url: `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
      prefill: {
        name: paymentform.name || "Guest",
        email: session?.user?.email || "guest@example.com",
        contact: "9000090000",
      },
      notes: {
        address: "Razorpay Corporate Office",
      },
      theme: {
        color: "#3399cc",
      },
    };

    const rzp1 = new Razorpay(options);
    rzp1.open();
  };

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>

      <div className="cover w-full bg-red-500 relative">
        <img
          className="object-cover w-full h-[350]"
          src="/cover.webp"
          alt="Cover"
        />
        <div className="absolute -bottom-20 right-[45%] border-white border-2 rounded-full">
          <img
            className="rounded-full"
            width={150}
            height={150}
            src="/dog.webp"
            alt="Profile"
          />
        </div>
      </div>

      <div className="info flex justify-center items-center my-24 flex-col gap-2">
        <div className="font-bold text-lg">@{username}</div>
        <div className="text-slate-400">creating web development tutorials</div>
        <div className="text-slate-400">
          269 . members . 69 posts . $89.76/month
        </div>

        <div className="payment flex gap-3 w-[80%]">
          <div className="supporters w-1/2 bg-slate-900 rounded-lg p-10">
            <h2 className="text-lg font-bold my-5">Supporters</h2>
            <ul className="my-5 text-lg">
              <li className="my-2 flex gap-2">
                <img width={23} src="/user.png" alt="User" />
                Sam donated $20 with a message
              </li>
              <li className="my-2 flex gap-2">
                <img width={23} src="/user.png" alt="User" />
                <span>
                  Sam donated <span className="font-bold">$30</span> with a
                  message "I support you bro"
                </span>
              </li>
            </ul>
          </div>

          <div className="makepayment w-1/2 bg-slate-900 rounded-lg p-10">
            <h2 className="text-2xl font-bold m-5">Make a payment</h2>
            <div className="flex gap-2 flex-col">
              <input
                name="name"
                onChange={handleChange}
                value={paymentform.name}
                type="text"
                placeholder="Enter your name"
                className="p-2 rounded-lg w-full bg-slate-800"
              />

              <input
                name="message"
                onChange={handleChange}
                value={paymentform.message}
                type="text"
                placeholder="Enter your message"
                className="p-2 rounded-lg w-full bg-slate-800"
              />

              <input
                name="amount"
                onChange={handleChange}
                value={paymentform.amount}
                type="number"
                placeholder="Enter amount"
                className="p-2 rounded-lg w-full bg-slate-800"
              />

              <button
                onClick={() => pay(paymentform.amount)}
                className="cursor-pointer bg-blue-500 p-2 rounded-lg"
              >
                Pay
              </button>
            </div>
            <div className="flex gap-2 mt-5">
              <button
                className=" cursor-pointer bg-slate-800 p-3 rounded-lg"
                onClick={() => pay(10)}
              >
                Pay ₹10
              </button>
              <button
                className=" cursor-pointer bg-slate-800 p-3 rounded-lg"
                onClick={() => pay(20)}
              >
                Pay ₹20
              </button>
              <button
                className=" cursor-pointer bg-slate-800 p-3 rounded-lg"
                onClick={() => pay(30)}
              >
                Pay ₹30
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentPage;
