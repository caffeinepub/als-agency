import List "mo:core/List";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

actor {
  type Lead = {
    name : Text;
    phone : Text;
    gymName : Text;
    email : Text;
    timestamp : Int;
  };

  module Lead {
    public func compare(lead1 : Lead, lead2 : Lead) : Order.Order {
      let timestampComparison = Int.compare(lead1.timestamp, lead2.timestamp);
      switch (timestampComparison) {
        case (#equal) {
          let nameComparison = Text.compare(lead1.name, lead2.name);
          switch (nameComparison) {
            case (#equal) {
              let gymComparison = Text.compare(lead1.gymName, lead2.gymName);
              switch (gymComparison) {
                case (#equal) { Text.compare(lead1.email, lead2.email) };
                case (order) { order };
              };
            };
            case (order) { order };
          };
        };
        case (order) { order };
      };
    };
  };

  let leads = List.empty<Lead>();

  public shared ({ caller }) func submitLead(name : Text, phone : Text, gymName : Text, email : Text) : async () {
    switch (validateLeadInput(name, phone, gymName, email)) {
      case (?errorMessage) { Runtime.trap(errorMessage) };
      case (_) {};
    };

    let newLead : Lead = {
      name;
      phone;
      gymName;
      email;
      timestamp = Time.now();
    };

    leads.add(newLead);
  };

  public query ({ caller }) func getAllLeads() : async [Lead] {
    let leadsArray = leads.toArray();
    leadsArray.sort();
  };

  func validateLeadInput(name : Text, phone : Text, gymName : Text, email : Text) : ?Text {
    if (name.size() == 0) {
      return ?("Name is required");
    };

    if (phone.size() == 0) {
      return ?("Phone is required");
    };

    if (gymName.size() == 0) {
      return ?("Gym name is required");
    };

    if (email.size() == 0) {
      return ?("Email is required");
    };

    if (not email.contains(#char('@'))) {
      return ?("Invalid email format");
    };

    null;
  };
};
