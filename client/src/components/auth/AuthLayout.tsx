import { ReactNode } from "react";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}
const AuthLayout = ({ title, subtitle, children }: AuthLayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div
        className="
          mx-auto
          flex
          min-h-[80vh]
          max-w-md
          items-center
          justify-center
        "
      >
        <div className="w-full rounded-xl bg-white p-6 shadow-lg sm:p-8">
          <h1
            className="
              text-center
              text-2xl
              font-bold
              text-gray-800
              sm:text-3xl
            "
          >
            {title}
          </h1>

          <p className="mt-2 text-center text-sm text-gray-500">
            {subtitle}
          </p>

          <div className="mt-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
export default AuthLayout;