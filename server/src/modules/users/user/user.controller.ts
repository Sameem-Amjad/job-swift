import {
  dellByIdService,
  getMyDetails,
  updateByIdService,
  getAllService,
  updateMyProfileDetails,
  loginService,
  createService,
  verifyEmailService,
} from "./user.service";
import { User } from "./user.model";
import { TryCatch } from "../../../middlewares/error";
import ErrorHandler from "../../../utils/utility-class";
import sendEmail from "../../../utils/sendEmail";

export const getAll = TryCatch(async (req, res, next) => {
  const users = await getAllService();
  return res.send({ succes: true, users });
});

export const registerUser = TryCatch(async (req, res, next) => {
  const { email, password, confirmPassword } = req.body;

  // Validate password and confirmPassword match
  if (password !== confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "Password and Confirm Password do not match.",
    });
  }

  // Call createService to create a new user
  const { token, user, verificationCode } = await createService(req.body);

  // Send verification email using sendEmail
  const emailSubject = "Verify Your Email";
  const emailText = `Your verification code is: ${verificationCode}`;
  await sendEmail({ to: user.email, subject: emailSubject, text: emailText });

  return res.status(201).json({
    success: true,
    message: "User registered successfully. Verification code sent to email.",
    token: token,
    user: { id: user._id, email: user.email },
  });
});

export const verifyEmail = TryCatch(async (req, res) => {
  const { email, code } = req.body;
  await verifyEmailService(email, code);

  return res.status(200).json({
    success: true,
    message: "Email verified successfully.",
  });
});

export const login = TryCatch(async (req, res) => {
  const token = await loginService(req.body);
  return res.status(201).json({ token, success: true });
});

export const getMyProfile = TryCatch(async (req, res) => {
  const profiledata = req.user;
  console.log("hehe:",profiledata?.id)
  const user = await getMyDetails(profiledata?.id);
  return res.status(201).json({ user, success: true });
});

export const deleteProfile = TryCatch(async (req, res, next) => {
  const { id } = req.params;
  const user = await dellByIdService(id);
  return res.status(201).json({
    user,
    success: true,
    message: "user deleted successfully",
  });
});

export const getByIdService = async (id: string) => {
  const user = await User.findByIdAndUpdate(id);
  if (!user) {
    throw new ErrorHandler("No user found", 404);
  }
  return user;
};

export const updateMyProfile = TryCatch(async (req, res, next) => {
  const user = req.user;
  const data = req.body;
  const profile = await updateMyProfileDetails(user.id, data);
  return res
    .status(200)
    .json({ profile, success: true, message: "My profile updated" });
});

export const updateUserProfile = TryCatch(async (req, res, next) => {
  const user = req.params.id;
  const data = req.body;
  const profile = await updateByIdService(user, data);
  return res
    .status(200)
    .json({ profile, success: true, message: "user updated" });
});

export const getUserById = TryCatch(async (req, res, next) => {
  const user = req.params.id;
  const profile = await getByIdService(user);
  return res
    .status(200)
    .json({ profile, success: true, message: "user updated" });
});
