function elsoFeladatInfo(valasztottKod) {
  let italKod = valasztottKod;
  switch (italKod) {
      case "K1":
          console.log("Espresso - 450 Ft");
          break;

      case "K2":
          console.log("Cappuccino - 650 Ft");
          break;

      case "T1":
          console.log("Zöld tea - 400 Ft");
          break;

      default:
          console.log("Érvénytelen italkód!");
  }
}