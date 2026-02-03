import React from 'react';
import { Provider } from 'react-redux';
import store from './store';
import Navbar from './components/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Register from './pages/Account/Register/RegisterPage';
import LoginPage from './pages/Account/LogIn/LoginPage';
import CreateCampaign from './pages/Campaign/CreateCampaignPage';
import CampaignList from './pages/CampaignListPage'
import CampaignDetails from './pages/Campaign/CampaignDetailsPage'
import Donate from './pages/Donate/DonatePage'
import About from './pages/Other/AboutPage'
import PrivacyPolicy from './pages/Other/PrivacyPolicyPage'
import Terms from './pages/Other/TermsPage'
import Contact from './pages/Other/ContactPage'
import HowItWorks from './pages/Other/HowItWorksPage'
import Account from './pages/Account/AccountPage'
import AccountUpdate from './pages/Account/AccountUpdatePage';
import DeleteUserAccount from './pages/Account/DeleteUserAccountPage';
import CampaignUpdate from './pages/Campaign/CampaignUpdateModal';
import PasswordReset from './pages/Account/PasswordResetPage'
import ConfirmResetPassword from './pages/Account/ConfirmPasswordReset';
import StaffPasswordReset from './pages/TeamMember/StaffPasswordReset'
import InvitationRegister from './pages/Account/InvitationRegister'
import Profile from './pages/Account/ProfilePage'
import UserDonations from './pages/Donate/UserDonationsPage';
import AcceptInvitation from './pages/Account/AcceptInvitationPage'
import Withdrawal from './pages/Withdrawal/WithdrawalPage';
import NotFound from './pages/Other/NotFoundPage'
import Patron from './pages/Patron/CreatePatronPage'
import PatronCampaign from './pages/Patron/PatronCampaignDetailsPage'
import PatronCampaignUpdate from './pages/Patron/PatronCampaignUpdatePage'
import PatronInvitationRegister from './pages/Patron/PatronInvitationRegisterPage';
import AcceptPatronInvitation from './pages/Patron/AcceptPatronInvitationPage';
import PatronCampaignWithdrawal from './pages/Withdrawal/PatronCampaignWithdrawalPage';
import Admin from './pages/Admin/AdminDasboardPage';
import AccountVerificationPage from './pages/Account/AccountVerificationPage';
import PaymentVerificationPage from './pages/Donate/PaymentVerificationPage'
import PayswitchPage from './pages/Donate/PayswitchInlineForm';
import Footer from './components/Footer';
import FAQ from './pages/Other/FAQ';
function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<CampaignList />} /> 
          <Route path="/login" element={<LoginPage />} /> 
          <Route path="/register" element={<Register />} />
          <Route path="/create-campaign/" element={<CreateCampaign />} /> 
          <Route path="/campaign/:slug/" element={<CampaignDetails />} />
          <Route path="/donate/:slug/" element={<Donate />} />
          <Route path="/payswitch/:slug/" element={<PayswitchPage />} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/privacy-policy" element={<PrivacyPolicy/>} />
          <Route path="/terms" element={<Terms/>} />
          <Route path="/faqs" element={<FAQ/>} />
          <Route path="/howitworks" element={<HowItWorks />} />
          <Route path="/about" element={<About/>} />
          <Route path="/account" element={<Account/>} />
          <Route path="/verify" element={<AccountVerificationPage/>} />
          <Route path="/account/update/" element={<AccountUpdate/>} />
          <Route path="/account/delete/" element={<DeleteUserAccount/>} />
          <Route path="/campaign-update/:slug/" element={<CampaignUpdate/>} />
          <Route path="/password-reset" element={<PasswordReset/>} />
          <Route path="/reset-password/:userId/:token" element={<ConfirmResetPassword/>} />
          <Route path="/staff-password-reset" element={<StaffPasswordReset />} />
          <Route path="/invitation-register" element={<InvitationRegister />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/user-donations" element={<UserDonations />} />
          <Route path="/accept-invitation" element={<AcceptInvitation />} />
          <Route path="/withdraw/:slug/" element={<Withdrawal/>} /> 
          <Route path="/patron/" element={<Patron/>} /> 
          <Route path="/patron-campaign/:slug/" element={<PatronCampaign />} />
          <Route path="/patron-campaign-update/:slug/" element={<PatronCampaignUpdate/>} />
          <Route path="/patron-invitation-register" element={<PatronInvitationRegister />} />
          <Route path="/accept-patron-invitation" element={<AcceptPatronInvitation />} />
          <Route path="/patron-withdraw/:slug/" element={<PatronCampaignWithdrawal/>} /> 
          <Route path="/admin" element={<Admin/>} /> 
          <Route path="*" element={<NotFound/>} /> 
        </Routes>
        <Footer />
      </BrowserRouter>
    </Provider>
  );
}

export default App;
