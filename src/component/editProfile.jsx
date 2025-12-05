import React, { useState, useEffect } from 'react';
import { 
  MessageCircle, User, Users, Bell, Settings, LogOut, Home, 
  ArrowLeft, MapPin, Phone, Camera, Upload, X, Save
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { getprofile, updateProfile } from '../features/userAction';
import { checkUser, RegisterUser } from '../features/authAction';
import Register from './register';


export default function EditProfile() {

  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.auth);
  const { data } = useSelector((state) => state.user);
// console.log(currentUser?._id);


  useEffect(() => {

    dispatch(getprofile());
    console.log("done");
    
  }, [ dispatch]);

  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const [Image, setImage] = useState({ coverimage: null, profileimage: null });
  const [preview, setPreviews] = useState({ coverimage: null, profileimage: null });

  const [formData, setFormData] = useState({
  });

  const navigate = (path) => {
    console.log("Navigate to:", path);
    alert(`Would navigate to: ${path}`);
  };

  // ------------------------------------
  // HANDLE TEXT INPUTS
  // ------------------------------------
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ------------------------------------
  // HANDLE IMAGE UPLOAD + PREVIEW
  // ------------------------------------
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    const name = e.target.name;

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviews((prev) => ({
          ...prev,
          [name]: reader.result,
        }));
      };
      reader.readAsDataURL(file);

      setImage((prev) => ({
        ...prev,
        [name]: file,
      }));
    }
  };

useEffect(() => {
  if (data) {
    setFormData({
      fullName: data.fullName || "",
      phone: data.phone || "",
      bio: data.bio || "",
      city: data.city || "",
      country: data.country || "",
      coverimage: data.coverImage || null,
      profileimage: data.profileImage || null,
    });
  }
}, [data]);

  // ------------------------------------
  // SUBMIT FORM
  // ------------------------------------
  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      coverimage: Image.coverimage,
      profileimage: Image.profileimage,
    };
    console.log(payload);
    
const Data = new FormData();
Data.append('fullName', formData?.fullName||"")
Data.append('phone', formData?.phone||"")
Data.append('city', formData?.city||"")
Data.append('country', formData?.country||"")
Data.append('bio', formData?.bio||"")

if(Image.coverimage !== null){
  Data.append('coverimage', Image?.coverimage||"")
  Data.append('coverPublicId', data?.coverimage?.publicId)
  
}
if(Image.profileimage !== null){
console.log("done");

  Data.append('profileimage', Image?.profileimage||"")
  Data.append('profilePublicId', data?.profileimage?.publicId)
}
    console.log("Form submitted:", Data);
    dispatch(updateProfile(Data))
  };

  // ------------------------------------
  // CANCEL
  // ------------------------------------
  const handleCancel = () => {
    if (window.confirm("Are you sure you want to discard changes?")) {
      navigate("/profile");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Edit Profile</h1>
          <p className="text-gray-600">Update your profile information and photos</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

          {/* ------------------------------------
              COVER PHOTO
          ------------------------------------ */}
          <div className="relative">

            <div
              className={`h-48 sm:h-64 ${
                formData?.coverimage?.image
                  ? "bg-cover bg-center bg"
                  : "bg-gradient-to-r from-pink-400 via-purple-500 to-blue-500"
              }`}
              style={
                formData?.coverimage?.image? { backgroundImage: `url(${formData.coverimage.image})` } : {backgroundImage: `url(${preview.coverimage})`}
              }
            >
              <div className="absolute inset-0  bg-opacity-30 flex items-center justify-center">
                <label className="cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    name="coverimage"
                  />
                  <div className="bg-white px-4 py-2 rounded-lg shadow-lg hover:bg-gray-50 transition flex items-center space-x-2">
                    <Camera className="w-5 h-5 text-gray-700" />
                    <span className="font-medium text-gray-700">Change Cover Photo</span>
                  </div>
                </label>
              </div>
            </div>

            {/* ------------------------------------
                PROFILE PICTURE
            ------------------------------------ */}
            <div className="absolute -bottom-16 left-8">
              <div className="relative">

{formData?.profileimage?.image? (
  <img
    src={formData.profileimage.image}
    alt="Profile"
    className="w-32 h-32 rounded-full border-4 border-white shadow-xl object-cover"
  />
) : preview?.profileimage ? (
  <img
    src={preview.profileimage}
    alt="Profile"
    className="w-32 h-32 rounded-full border-4 border-white shadow-xl object-cover"
  />
) : (
  <div
    className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 
      rounded-full flex items-center justify-center text-white font-bold 
      text-4xl border-4 border-white shadow-xl"
  >
    {formData.fullName?.[0]||""}
  </div>
)}

                <label className="absolute bottom-0 right-0 cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    name="profileimage"
                  />
                  <div className="bg-blue-600 p-2 rounded-full shadow-lg hover:bg-blue-700 transition">
                    <Camera className="w-5 h-5 text-white" />
                  </div>
                </label>

              </div>
            </div>

          </div>

          {/* ------------------------------------
              FORM SECTION
          ------------------------------------ */}
          <div className="pt-20 px-6 sm:px-8 pb-8">
            <div className="space-y-6">

              {/* Full Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-gray-200 
                      focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-gray-200 
                      focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>

              {/* Bio */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Bio
                </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  rows="4"
                  maxLength={150}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition resize-none"
                  placeholder="Tell us about yourself..."
                />
                <p className="text-xs text-gray-500 mt-1">{formData?.bio?.length} / 150 characters</p>
              </div>

              {/* City & Country */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-gray-200 
                        focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                      placeholder="New York"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Country</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-gray-200 
                        focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                      placeholder="USA"
                    />
                  </div>
                </div>
              </div>

              {/* Submit + Cancel */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button
                  onClick={handleSubmit}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 
                    rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition 
                    transform hover:scale-[1.02] shadow-lg flex items-center justify-center space-x-2"
                >
                  <Save className="w-5 h-5" />
                  <span>Save Changes</span>
                </button>

                <button
                  onClick={handleCancel}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold 
                    hover:bg-gray-300 transition flex items-center justify-center space-x-2"
                >
                  <X className="w-5 h-5" />
                  <span>Cancel</span>
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* PRIVACY SETTINGS */}
        <div className="bg-white rounded-2xl shadow-sm mt-6 p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Privacy Settings</h2>

          {/* Setting Toggle */}
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-semibold text-gray-700">Show email on profile</p>
                <p className="text-sm text-gray-500">Let others see your email</p>
              </div>
              <input type="checkbox" className="w-5 h-5 text-blue-600 border-gray-300 rounded" />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-semibold text-gray-700">Show phone on profile</p>
                <p className="text-sm text-gray-500">Let others see your phone number</p>
              </div>
              <input type="checkbox" className="w-5 h-5 text-blue-600 border-gray-300 rounded" />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="font-semibold text-gray-700">Allow friend requests</p>
                <p className="text-sm text-gray-500">Others can send you requests</p>
              </div>
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 text-blue-600 border-gray-300 rounded"
              />
            </label>
          </div>

        </div>
      </div>
    </div>
  );
}
