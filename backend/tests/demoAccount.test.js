jest.mock("../models/User", () => ({
  create: jest.fn(),
  findOne: jest.fn(),
}));

const User = require("../models/User");
const ensureDemoAccount = require("../config/demoAccount");

describe("demo account provisioning", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("creates the documented demo account when it does not exist", async () => {
    User.findOne.mockReturnValue({
      select: jest.fn().mockResolvedValue(null),
    });
    User.create.mockResolvedValue({});

    await ensureDemoAccount();

    expect(User.create).toHaveBeenCalledWith({
      name: "TradeNest Demo",
      email: "demo@tradenest.com",
      password: "TradeNestDemo2026!",
    });
  });

  test("resets an existing demo account to the documented password", async () => {
    const user = {
      comparePassword: jest.fn().mockResolvedValue(false),
      save: jest.fn().mockResolvedValue(undefined),
    };
    User.findOne.mockReturnValue({
      select: jest.fn().mockResolvedValue(user),
    });

    await ensureDemoAccount();

    expect(user.password).toBe("TradeNestDemo2026!");
    expect(user.save).toHaveBeenCalledTimes(1);
    expect(User.create).not.toHaveBeenCalled();
  });

  test("leaves an existing demo account with the correct password untouched", async () => {
    const user = {
      comparePassword: jest.fn().mockResolvedValue(true),
      save: jest.fn(),
    };
    User.findOne.mockReturnValue({
      select: jest.fn().mockResolvedValue(user),
    });

    await ensureDemoAccount();

    expect(user.save).not.toHaveBeenCalled();
    expect(User.create).not.toHaveBeenCalled();
  });
});
