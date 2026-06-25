import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "../components/ProtectedRoute";
import BookDetails from "../pages/BookDetails";
import UploadBook from "../pages/UploadBook";
import MyBooks from "../pages/MyBooks";
import Wishlist from "../pages/Wishlist";
import MyProgress from "../pages/MyProgress";
import RecommendedBooks from "../pages/RecommendedBooks";
import Profile from "../pages/Profile";
import AdminDashboard from "../pages/AdminDashboard";
import EditBook from "../pages/EditBook";
function AppRoutes() {

    return (
        <Routes>
            <Route path="/" element={<Login />}/>
            <Route path="/login" element={<Login />}/>
            <Route path="/register" element={<Register />}/>
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}/>
            <Route path="/books/:id" element={<ProtectedRoute><BookDetails /></ProtectedRoute>}/>
            <Route path="/upload-book" element={<UploadBook />}/>
            <Route path="/my-books" element={<MyBooks />}/>
            <Route path="/wishlist" element={<Wishlist />}/>
            <Route path="/my-progress" element={<MyProgress />}/>
            <Route path="/recommended-books" element={<RecommendedBooks />}/>
            <Route path="/profile" element={<Profile />}/>
            <Route path="/admin" element={<AdminDashboard />}/>
            <Route path="/edit-book/:id"element={<EditBook />}/>
        </Routes>
    );
}
export default AppRoutes;
