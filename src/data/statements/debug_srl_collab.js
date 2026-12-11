import { app_login_url } from "../../config.js";
import gatesXdebug_img from "../images/gatesXdebug.webp";

export const debug_collab = {
    id: "debug-collab",
    title: "Floating Gates x Debug",
    excerpt:
        "Floating Gates and Debug Srl announce an operational partnership: when a project demands complex mechanical design together with in-machine CNC controls that anticipate issues before they stop production, the two teams join forces under a single, unified workflow.",
    content: [
        {
            sub_title: "Two complementary expertise, one operational team",
            sub_content:
                "Floating Gates and Debug Srl have entered into an agreement to operationally share projects whenever a customer's need sits at the intersection of their two domains: a complex mechanical design setup on one side, and the implementation of intelligent controls inside CNC machines on the other. Rather than handing work back and forth between separate vendors, the two companies act as one team, with shared planning, shared responsibilities, and a single point of contact for the customer.",
        },
         {
            sub_title: "Forecasting issues before they become downtime",
            sub_content:
                "The controls deployed by Debug Srl inside the CNC machines are designed to forecast possible issues ahead of time: detecting drift in tolerances, anomalous vibrations, tool wear trends, and process deviations that would otherwise surface only as scrap parts or unplanned stops. By catching these signals early, the collaboration shifts maintenance and quality interventions from reactive to predictive, keeping operations locked on plan instead of locked down by failures.",
        },
        {
            sub_title: "Avoiding disasters",
            sub_content:
                "Once a risk is forecast, the system doesn't just report it: it locks the operations, preventing the process from continuing into a known failure mode. This \"lock\" discipline, combined with Floating Gates' mechanical design rigor, means corrective actions can be engineered into the setup itself, so the same class of issue cannot reappear. The result is a production environment that is stable by design, not by constant supervision.",
        },
        {
            sub_title: "What customers can expect",
            sub_content:
                "Customers bringing projects that combine demanding mechanical design with the need for intelligent, self-protecting CNC operations now have a single partner covering the full arc: design, control implementation, forecasting, and operational locking. Fewer surprises, fewer unplanned stops, and a workflow in which mechanical and controls expertise are aligned from day one.",
        },
    ],
    image: gatesXdebug_img,
    author: "Mattia Samiolo",
    callToActionLink: app_login_url,
    callToActionText: "Explore the Value",
};
