const User = require("../models/User");

const demoEmail = "demo@tradenest.com";
const demoPassword = "TradeNestDemo2026!";

async function ensureDemoAccount() {
  const user = await User.findOne({ email: demoEmail }).select("+password");

  if (!user) {
    await User.create({
      name: "TradeNest Demo",
      email: demoEmail,
      password: demoPassword,
    });
    console.log("Created the TradeNest demo account.");
    return;
  }

  if (!(await user.comparePassword(demoPassword))) {
    user.password = demoPassword;
    await user.save();
    console.log("Reset the TradeNest demo account password.");
  }
}

module.exports = ensureDemoAccount;
