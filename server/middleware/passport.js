import User from "../models/user.model.js";
import LocalStrategy from "passport-local";
import passport from "passport";

const auth = new LocalStrategy(async (username, password, done) => {
  try {
    console.log("Login attempt for username:", username);
    const user = await User.findOne({ username });
    if (!user) {
      return done(null, false, { message: "Incorrect username." });
    }
    const isPasswordMatch = await user.comparePassword(password);
    if (!isPasswordMatch) {
      return done(null, false, { message: "Incorrect password." });
    }
    return done(null, user);
  } catch (error) {
    return done(error);
  }
});

passport.use(auth);

const passportMiddleware = passport.authenticate("local", { session: false });

export default passportMiddleware;
