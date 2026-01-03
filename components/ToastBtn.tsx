'use client'
import toast from "react-hot-toast";

export default function ToastBtn() {
  return (
    <>
      <button onClick={() => toast.success('hello toast!')}>Toast Me</button>
    </>
  );
}
