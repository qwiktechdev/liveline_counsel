import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductUploadForm from "./pages/Dashboard";
import Dashboard from "./pages/MainDasboard";
import ViewProduct from "./comp/ViewProduct";
import ProductDetail from "./pages/ProductDetails";
import WhoWeAre from "./pages/WhoWeAre";
import ContactUS from "./pages/ContactUS";
import Services from "./pages/Services";
import Insights from "./pages/Insights";
import UserRegistration from "./pages/UserRegistration";
import UserLogPage from "./pages/UserLogPage";
import TransactionPage from "./pages/Transaction";
import Transfer from "./pages/Transfer.tsx";
import Logtransfer from "./pages/Logtransfer";
import LoanPage from "./pages/LoanPage";
import LoanLog from "./pages/LoanLog";
import FundAccount from "./pages/FundAccount";
import Support from "./pages/Support";
import ContactMessages from "./pages/ContactMessages";
import AccountSettingsPage from "./pages/AccountSeetingPage";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<WhoWeAre />} />
          <Route path="/who-we-are" element={<Navigate to="/about" replace />} />
          <Route path="/services" element={<Services />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/Contact-us" element={<ContactUS />} />
          <Route path="/admin/contact-messages" element={<ContactMessages />} />
          <Route path="/book-consultation" element={<Navigate to="/Contact-us" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />
          <Route path="/register" element={<UserRegistration />} />
          <Route path="/auth/dashboard" element={<Dashboard />} />
          <Route path="/auth/User/dashboard" element={<UserLogPage />} />
          <Route path="/auth/transaction/dashboard" element={<TransactionPage />} />
          <Route path="/auth/transfer/dashboard" element={<Transfer />} />
          <Route path="/transfer-history/:token" element={<Logtransfer />} />
          <Route path="/auth/loan/dashboard" element={<LoanPage />} />
          <Route path="/loan-history/:token" element={<LoanLog />} />
          <Route path="/auth/fund-account/dashboard" element={<FundAccount />} />
          <Route path="/auth/account-support/dashboard" element={<Support />} />
          <Route path="/auth/account-setting/dashboard" element={<AccountSettingsPage />} />
          <Route path="/upload/admin" element={<ProductUploadForm />} />
          <Route path="/upload/product" element={<ViewProduct />} />
          <Route path="/products/:productName" element={<ProductDetail />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
