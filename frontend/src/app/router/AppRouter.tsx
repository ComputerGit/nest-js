//frontend\src\app\router\AppRouter.tsx

import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { PageLoader } from "../../shared/ui/PageLoader";
import { ProtectedRoute } from "../guards/ProtectedRoute";
import { CalculatorLayout } from "../../features/calculator/CalculatorLayout";

// --- LAZY IMPORTS ---
const MainLayout = lazy(() =>
  import("../../shared/layouts/MainLayout").then((m) => ({
    default: m.MainLayout,
  })),
);

const HomePage = lazy(() =>
  import("../../pages/home/HomePage").then((m) => ({ default: m.HomePage })),
);

const LoginPage = lazy(() =>
  import("../../pages/auth/LoginPage").then((m) => ({ default: m.LoginPage })),
);

// --- ADMIN & EMPLOYEE PAGES ---
const AdminDashboard = lazy(() =>
  import("../../pages/admin/AdminDashboard").then((m) => ({
    default: m.AdminDashboard,
  })),
);

const CreateEmployeePage = lazy(() =>
  import("../../pages/employee/CreateEmployeePage").then((m) => ({
    default: m.default, // Assuming you used 'export default' in this specific file
  })),
);

// --- PUBLIC FEATURES ---
const FullHomeCalculator = lazy(() =>
  import("../../features/calculator/FullHomeCalculator").then((m) => ({
    default: m.FullHomeCalculator,
  })),
);

const KitchenCalculator = lazy(() =>
  import("../../features/calculator/KitchenCalculator").then((m) => ({
    default: m.KitchenCalculator,
  })),
);

const WardrobeCalculator = lazy(() =>
  import("../../features/calculator/WardrobeCalculator").then((m) => ({
    default: m.WardrobeCalculator,
  })),
);

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* ================= PUBLIC ZONE (JC Interiors Site) ================= */}
          <Route path="/" element={<HomePage />} />

          {/* ✅ ADDED: The new Calculator is now accessible to public users */}
          <Route path="/calculator" element={<CalculatorLayout />}>
            <Route path="full-home" element={<FullHomeCalculator />} />
            <Route path="kitchen" element={<KitchenCalculator />} />
            <Route path="wardrobe" element={<WardrobeCalculator />} />
          </Route>

          <Route path="/login" element={<LoginPage />} />
          <Route path="/unauthorized" element={<div>Access Denied</div>} />

          {/* ================= PRIVATE ZONE (Admin Panel) ================= */}
          {/* 1. The Layout Shell (Sidebar + Header) */}
          <Route element={<MainLayout />}>
            {/* 2. Security Check (Must be Logged In) */}
            <Route element={<ProtectedRoute />}>
              <Route path="/profile" element={<div>My Profile</div>} />

              {/* 3. STRICT ADMIN ZONE (Must be 'admin') */}
              <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
                <Route path="/admin" element={<AdminDashboard />} />

                {/* 🚨 FIXED: Moved employee registration INSIDE the admin check */}
                <Route
                  path="/admin/register-employee"
                  element={<CreateEmployeePage />}
                />
              </Route>

              {/* 4. SHARED WORKSPACE ZONE (Employees & Admins) */}
              <Route
                element={
                  <ProtectedRoute allowedRoles={["employee", "admin"]} />
                }
              >
                <Route path="/workspace" element={<div>My Workspace</div>} />
              </Route>
            </Route>
          </Route>

          {/* ================= FALLBACK ================= */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};
