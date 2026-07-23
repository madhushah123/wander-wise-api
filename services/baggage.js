import { NotFoundError } from "../errors/not-found.js";
import Baggage from "../models/baggage.js";
import { getOne as getTrip } from "./trip.js";

export const create = async (data, userId, tripId) => { // data => { name: "jacket" }
    /**
     * create(data)=> create({ ...data, user: userId }) 
     * create({ name: "jacket" }) => create({ name: "jacket", user: "<userId>" })
     */

    /** 
     * Before creating baggage, We need to first check
     * whether or not the trip exists and belongs to the user. 
     * If the trip doesn't exist or doesn't belong to the user, we should throw an error.
     */
    await getTrip(tripId, userId); // Verify that the trip belongs to the user
    const baggage = await Baggage.create({ ...data, user: userId, trip: tripId });
    return baggage;
}

export const getAll = async (userId, tripId) => {
    const baggages = await Baggage.find({ user: userId, trip: tripId });
    return baggages;
}

export const getOne = async (_id, userId, tripId) => {
    const baggage = await Baggage.findOne(
        { _id, user: userId, trip: tripId }
    );
    if (!baggage) {
        throw new NotFoundError("Baggage not found!");
    }
    return baggage;
}

export const update = async (_id, data, userId, tripId) => {
    const baggage = await Baggage.findOneAndUpdate(
        { _id, user: userId, trip: tripId }, 
        data, 
        { returnDocument: 'after' }
    );
    if (!baggage) throw new NotFoundError("Baggage not found!");
    return baggage;
}

export const destroy = async (_id, userId, tripId) => {
    const baggage = await Baggage.findOneAndDelete(
        { _id, user: userId, trip: tripId }
    );
    if (!baggage) throw new NotFoundError("Baggage not found!");
    return baggage;
};