import { faToEnDigits } from "./utils";

export class Normalize {
  public static phoneNumber(number: string) {
    return faToEnDigits(number.replace(" ", ""));
  }
  public static otp(code: string) {
    return faToEnDigits(code.replace(" ", ""));
  }
  public static number(number: string) {
    return Number(faToEnDigits(number.replace(" ", "")));
  }
}
