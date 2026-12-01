import { PRICING } from "@/data/servicePrices";
import { ServiceType } from "@/types/ClientRequest";
import { useMemo } from "react";

interface PaymentResult {
  clientPrice: number;   // what client pays monthly
  staffPay: number;      // staff salary
  companyMargin: number; // Zana’s profit
}

interface Options {
  extraChildren?: number;
  extraRooms?: number;
  extraDays?: number;
  extraHours?: number;
  extraFloors?: number;
  newBorns?: number;
  extraDiners?: number;
  numberOfPassengers?: number;
  elderHealthConditions?: number;
  nightShift?: boolean;
}

const BASE_STAFF_PAY = 50000;

export function usePaymentPlan(
  service: ServiceType,
  options: Options = {}
): PaymentResult {
  return useMemo(() => {
    let clientPrice = PRICING[service];
    const staffPay = BASE_STAFF_PAY;

    // ✅ Add-ons
    if (options.extraChildren && options.extraChildren > 0) {
      clientPrice += (options.extraChildren) * 25000;
    }

    if (options.extraRooms && options.extraRooms > 0) {
      clientPrice += (options.extraRooms < 3 ? 1 : options.extraRooms/3) * 15000; // change back to 35000
    }

    if (options.nightShift && options.extraDays && options.extraDays > 0) {
      clientPrice += options.extraDays * 10000;
    }

    if (options.numberOfPassengers && options.numberOfPassengers > 0) {
      clientPrice += (options.numberOfPassengers < 3 ? 1 : options.numberOfPassengers/3) * 15000;
    }

    if (options.extraDays && options.extraDays > 0) {
      clientPrice += (options.extraDays <= 2 ? 1 : options.extraDays/2) * 16500; // change back to 22500
    }

    // increase price if working hours are more than 10 hours
    if (options.extraHours && options.extraHours > 0 && options.extraDays) {
      clientPrice += (options.extraHours > 10 ? 10000 * options?.extraDays: 0) ;
    }

    if (options.extraFloors && options.extraFloors > 0) {
      clientPrice += (options.extraFloors < 2 ? 1 : options.extraFloors/2) * 18000;
    }

    if (options.extraDiners && options.extraDiners > 0) {
      clientPrice += (options.extraDiners <= 2 ? 1 : options.extraDiners/2) * 40000;
    }

    // Add 15k per new born
    if (options.newBorns && options.newBorns > 0) {
      clientPrice += (options.newBorns) * 15000;
    }

     // Add 15k per elder health condition
    if (options.elderHealthConditions && options.elderHealthConditions > 0) {
      clientPrice += (options.elderHealthConditions) * 50000;
    }

    // round to nearest 100
    if (clientPrice % 100 !== 0) {
        clientPrice = Math.ceil(clientPrice / 100) * 100;
    }

    const companyMargin = clientPrice - staffPay;

    return {
      clientPrice,
      staffPay,
      companyMargin,
    };
  }, [service, options]);
}
