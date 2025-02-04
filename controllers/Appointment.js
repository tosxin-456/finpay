require("dotenv").config();
const Appointment = require("../models/Appointments");
const User = require("../models/User");
const Company = require("../models/Company");

const ZOOM_API_KEY = process.env.ZOOM_API_KEY;
const ZOOM_API_SECRET = process.env.ZOOM_API_SECRET;
const ZOOM_USER_ID = process.env.ZOOM_USER_ID;

// Function to create a Zoom meeting
const createZoomMeeting = async (appointmentDate) => {
    const url = "https://api.zoom.us/v2/users/me/meetings";

    const requestBody = {
        topic: "Appointment Meeting",
        type: 2, // Scheduled meeting
        start_time: new Date(appointmentDate).toISOString(), // ISO format
        duration: 30, // Default to 30 mins
        timezone: "UTC",
        agenda: "Appointment discussion",
        settings: {
            host_video: true,
            participant_video: true,
            join_before_host: false,
            mute_upon_entry: true,
            approval_type: 0, // No registration required
        },
    };

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${ZOOM_API_KEY}`,
            },
            body: JSON.stringify(requestBody),
        });

        if (!response.ok) {
            throw new Error(`Zoom API error: ${response.statusText}`);
        }

        const data = await response.json();
        return data.join_url; // Return the meeting link
    } catch (error) {
        console.error("Error creating Zoom meeting:", error);
        return null;
    }
};

// Create an appointment
const createAppointment = async (req, res) => {
    try {
        const { userId, companyId, date } = req.body;

        if (!userId || !companyId || !date) {
            return res.status(400).json({ error: "All fields are required" });
        }

        const zoomLink = await createZoomMeeting(date);
        if (!zoomLink) {
            return res.status(500).json({ error: "Failed to generate Zoom link" });
        }

        const appointment = await Appointment.create({
            userId,
            companyId,
            date,
            link: zoomLink,
        });

        res.status(201).json(appointment);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to create appointment" });
    }
};

// Get all appointments
const getAllAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.findAll({ include: [User, Company] });
        res.status(200).json({
            message:"successfully retrieved appointmnets",
            appointments});
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch appointments" });
    }
};

// Get a single appointment by ID
const getAppointmentById = async (req, res) => {
    try {
        const appointment = await Appointment.findByPk(req.params.id, { include: [User, Company] });

        if (!appointment) {
            return res.status(404).json({ error: "Appointment not found" });
        }

        res.status(200).json(appointment);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch appointment" });
    }
};

// Update an appointment
const updateAppointment = async (req, res) => {
    try {
        const { userId, companyId, date } = req.body;
        const appointment = await Appointment.findByPk(req.params.id);

        if (!appointment) {
            return res.status(404).json({ error: "Appointment not found" });
        }

        appointment.userId = userId || appointment.userId;
        appointment.companyId = companyId || appointment.companyId;
        appointment.date = date || appointment.date;

        await appointment.save();

        res.status(200).json(appointment);
    } catch (error) {
        res.status(500).json({ error: "Failed to update appointment" });
    }
};

// Delete an appointment
const deleteAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findByPk(req.params.id);

        if (!appointment) {
            return res.status(404).json({ error: "Appointment not found" });
        }

        await appointment.destroy();
        res.status(200).json({ message: "Appointment deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete appointment" });
    }
};

module.exports = {
    createAppointment,
    getAllAppointments,
    getAppointmentById,
    updateAppointment,
    deleteAppointment,
};
