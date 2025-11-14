import React from 'react';
import { Routes, Route } from 'react-router-dom';

import ScanSearchPage from '../features/pos/ScanSearchPage';
import CartPage from '../features/pos/CartPage';
import CustomerPage from '../features/customers/CustomerPage';
import PromotionsPage from '../features/promotions/PromotionsPage';
import PaymentPage from '../features/payments/PaymentPage';
import InvoicePage from '../features/pos/InvoicePage';
import ReturnsPage from '../features/pos/ReturnsPage';
import ReportsPage from '../features/reporting/ReportsPage';
import LoginPage from '../features/auth/LoginPage';

const Home = () => <div>Home (Dashboard/Role)</div>;
const NotFound = () => <div>Page Not Found</div>;

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/scan" element={<ScanSearchPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/customer" element={<CustomerPage />} />
      <Route path="/promotions" element={<PromotionsPage />} />
      <Route path="/payment" element={<PaymentPage />} />
      <Route path="/invoice" element={<InvoicePage />} />
      <Route path="/returns" element={<ReturnsPage />} />
      <Route path="/reports" element={<ReportsPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
