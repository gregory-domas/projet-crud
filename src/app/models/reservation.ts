export interface Reservation {
    id : number;
    user_id : number;
    parking_id : number;
    quantity : number;
    start_date : Date;
    end_date : Date;
}