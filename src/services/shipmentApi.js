 
import { shipments } from "../data/shipments";

export function fetchShipments() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const shouldFail = false;

      if (shouldFail) {
        reject("Failed to fetch shipments");
      } else {
        resolve(shipments);
      }
    }, 1200);
  });
}
