import Debug "mo:base/Debug";
import Time "mo:base/Time";
import Float "mo:base/Float";

actor DBank {
    stable var currentValue: Float = 0.0;
    var startTime = Time.now();

    public func deposit(amount: Float) : async () {
        if (currentValue != currentValue) { currentValue := 0.0; };
        currentValue := currentValue + amount;
    };
    public func withdraw(amount: Float) : async () {
        if (currentValue != currentValue) { currentValue := 0.0; };
        if (amount <= currentValue) {
            currentValue := currentValue - amount;
        }
    };

    public func compoundInterest() : async () {
        if (currentValue != currentValue) { currentValue := 0.0; };
        let currentTime = Time.now();
        let secondsPassed = (currentTime - startTime)/1000000000;
        if (secondsPassed > 0) {
            currentValue := currentValue * Float.pow(1.01, Float.fromInt(secondsPassed));
            startTime := currentTime;
        };
    };
    
    public query func checkBalance() : async Float {
        if (currentValue != currentValue) {
            return 0.0;
        } else {
            return currentValue;
        };
    };
};
