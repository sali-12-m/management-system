const express = require("express");

const {
  getStats,
  getAttendanceOverview,
  getSessions,
  createSession,
  updateSession,
  deleteSession,
} = require("../controllers/dashboardController");

const { protect } = require("../middleware/authMiddleware");

const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.use(protect);
router.get("/stats", getStats);
router.get("/attendance-overview", getAttendanceOverview);

router.get("/sessions", getSessions);

router.post("/sessions", authorize("admin", "supervisor"), createSession);

router.put("/sessions/:id", authorize("admin", "supervisor"), updateSession);

router.delete("/sessions/:id", authorize("admin", "supervisor"), deleteSession);

module.exports = router;