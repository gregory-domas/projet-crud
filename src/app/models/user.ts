import { Reservation } from "./reservation";

export interface User {
    id : number;
    first_name : String;
    last_name : String;
    email : String;
    username : String;
    password : String;
    reservations : Reservation[];
}