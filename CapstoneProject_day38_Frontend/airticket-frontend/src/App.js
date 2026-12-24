//import './App.css';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// HOME
import HomePage from "./components/homePage/homePage";

// AUTH
import UserLogin from "./components/auth/userLogin/userLogin";
import UserRegister from "./components/auth/userRegister/userRegister";

// USER
import UserProfile from "./components/user/userProfile/userProfile";
import SearchFlights from "./components/user/searchFlights/searchFlights";
import BookFlight from "./components/user/bookFlight/bookFlight";
import MyBookings from "./components/user/myBookings/myBookings";
import MyTickets from "./components/user/myTickets/myTickets";
import Payment from "./components/user/payment/payment";
import Wallet from "./components/user/wallet/wallet";
import RoleRequest from "./components/user/roleRequest/roleRequest";
import SubmitFeedback from './components/user/submitFeedback/submitFeedback';

// GPAY
import GpayPayment from "./components/gpayPayment/gpayPayment";

// ADMIN
import AdminDashboard from "./components/admin/adminDashboard/adminDashboard";
import ManageUsers from './components/admin/manageUsers/manageUsers';
import ManagePayments from './components/admin/managePayments/managePayments';
import ManageRoleRequests from './components/admin/manageRoleRequests/manageRoleRequests';
import ManageFlights from './components/admin/manageFlights/manageFlights';
import ManageBookings from './components/admin/manageBookings/manageBookings';
import ManageRoutes from './components/admin/manageRoutes/manageRoutes'; 
import AdminProfile from "./components/admin/adminProfile/adminProfile";
import ManageFeedback from './components/admin/manageFeedback/manageFeedback';

// FLIGHT OWNER
import FlightOwnerDashboard from './components/fligthOwner/flightOwnerDashboard/flightOwnerDashboard';
import OwnerFlights from './components/fligthOwner/ownerFlights/ownerFlights';
import OwnerRoutes from './components/fligthOwner/ownerRoutes/ownerRoutes';
import OwnerSeats from './components/fligthOwner/ownerSeats/ownerSeats';
import OwnerEarnings from './components/fligthOwner/ownerEarnings/ownerEarnings';
import OwnerReviews from './components/fligthOwner/ownerReviews/ownerReviews';
import OwnerProfile from './components/fligthOwner/ownerProfile/ownerProfile';
import OwnerBookings from './components/fligthOwner/ownerBookings/ownerBookings';

function App() {
  return (
     <>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
            borderRadius: '10px',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#28a745',
              secondary: '#fff',
            },
          },
          error: {
            duration: 3000,
            iconTheme: {
              primary: '#dc3545',
              secondary: '#fff',
            },
          },
        }}
      />
    <BrowserRouter>
      <Routes>

  {/* HOME */}
  <Route path="/" element={<HomePage />} />

  {/* AUTH */}
  <Route path="/login" element={<UserLogin />} />
  <Route path="/register" element={<UserRegister />} />

  {/* USER */}
  <Route path="/profile" element={<UserProfile />} />
  <Route path="/search" element={<SearchFlights />} />
  <Route path="/bookFlight" element={<BookFlight />} />
  <Route path="/bookings" element={<MyBookings />} />
  <Route path="/tickets" element={<MyTickets />} />
  <Route path="/payment" element={<Payment />} />
  <Route path="/wallet" element={<Wallet />} />
  <Route path="/roleRequest" element={<RoleRequest />} />
  <Route path="/submitFeedback" element={<SubmitFeedback/>} />

  {/* GPAY */}
  <Route path="/gpay" element={<GpayPayment />} />

  {/* ADMIN */}
  <Route path="/adminDashboard" element={<AdminDashboard />} />
  <Route path="/manageUsers" element={<ManageUsers />} />
  <Route path="/managePayments" element={<ManagePayments />} />
  <Route path="/manageRoleRequests" element={<ManageRoleRequests />} />
  <Route path="/manageBookings" element={<ManageBookings/>}/>
  <Route path="/manageFlights" element={<ManageFlights/>}/>
  <Route path="/manageRoutes" element={<ManageRoutes/>}/>
  <Route path="/adminProfile" element={<AdminProfile />} />
  <Route path="/manageFeedback" element={<ManageFeedback/>}/>
  {/* FLIGHT OWNER */}
  <Route path="/flightOwnerDashboard" element={<FlightOwnerDashboard />} />
  <Route path="/ownerFlights" element={<OwnerFlights />} />
  <Route path="/ownerRoutes" element={<OwnerRoutes />} />
  <Route path="/ownerSeats" element={<OwnerSeats />} />
  <Route path="/ownerEarnings" element={<OwnerEarnings />} />
  <Route path="/ownerReviews" element={<OwnerReviews />} /> 
  <Route path="/ownerProfile" element={<OwnerProfile />} />
  <Route path="/ownerBookings" element={<OwnerBookings />} />
  

</Routes>
    </BrowserRouter>
  </>
  );
}

export default App;