import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import EventRoundedIcon from "@mui/icons-material/EventRounded";
import HowToRegRoundedIcon from "@mui/icons-material/HowToRegRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import EventSeatRoundedIcon from "@mui/icons-material/EventSeatRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import Loader from "../components/common/Loader";
import StatCard from "../components/dashboard/StatCard";
import UpcomingEvents from "../components/dashboard/UpcomingEvents";
import TypeBreakdown from "../components/dashboard/TypeBreakdown";
import QuickActions from "../components/dashboard/QuickActions";
import { useData } from "../context/DataContext";
import usePageTitle from "../hooks/usePageTitle";
import { TOKENS } from "../theme";
import {
  formatDateTimeLong,
  getDateBadge,
  isPastEvent,
  sortEventsByDate,
} from "../utils/formatters";

const DashboardPage = () => {
  usePageTitle("Panel general");

  const { events, participants, enrollments, loading, getEnrollmentCount } =
    useData();

  if (loading && events.length === 0) {
    return (
      <>
        <Typography variant="overline" color="primary.main">
          Panel general
        </Typography>
        <Typography
          variant="h3"
          sx={{ fontSize: { xs: "1.7rem", sm: "2.15rem" }, mb: 2 }}
        >
          Preparando tu panel...
        </Typography>
        <Loader
          message="Cargando eventos, participantes e inscripciones..."
          minHeight={420}
        />
      </>
    );
  }

  const upcomingEvents = sortEventsByDate(
    events.filter((event) => !isPastEvent(event.date, event.time)),
  );

  const nextEvent = upcomingEvents[0];
  const nextEventBadge = nextEvent ? getDateBadge(nextEvent.date) : null;
  const availableSeats = events.reduce(
    (total, event) =>
      total +
      Math.max(Number(event.capacity) - getEnrollmentCount(event.id), 0),
    0,
  );
  const students = participants.filter(
    (participant) => participant.role === "estudiante",
  ).length;
  const teachers = participants.filter(
    (participant) => participant.role === "docente",
  ).length;

  return (
    <Box>
      <Paper
        sx={{
          position: "relative",
          overflow: "hidden",
          p: { xs: 2.6, sm: 3.5, lg: 4.2 },
          mb: 3,
          borderRadius: "20px",
          border: "none",
          background: TOKENS.gradient,
          color: "#FFFFFF",
          boxShadow: "0 24px 60px rgba(11, 37, 69, 0.24)",
          "&::before": {
            content: '""',
            position: "absolute",
            width: 420,
            height: 420,
            borderRadius: "50%",
            top: -240,
            right: -110,
            background:
              "radial-gradient(circle, rgba(244,183,64,0.22), transparent 68%)",
          },
          "&::after": {
            content: '""',
            position: "absolute",
            width: 340,
            height: 340,
            borderRadius: "50%",
            bottom: -260,
            right: 240,
            background:
              "radial-gradient(circle, rgba(46,107,176,0.55), transparent 70%)",
          },
        }}
      >
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: { xs: "column", lg: "row" },
            alignItems: { xs: "flex-start", lg: "center" },
            gap: { xs: 2.6, lg: 4 },
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ maxWidth: 690 }}>
            <Typography
              variant="overline"
              sx={{
                color: TOKENS.accent,
                fontSize: 11,
                letterSpacing: "0.16em",
              }}
            >
              Panel general
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "1.75rem", sm: "2.25rem", lg: "2.55rem" },
                lineHeight: 1.14,
                mt: 0.5,
                mb: 1.3,
              }}
            >
              Hola, Coordinación
            </Typography>
            <Typography
              sx={{
                color: "rgba(255,255,255,0.72)",
                fontSize: { xs: 13.5, sm: 14.5 },
                lineHeight: 1.7,
                maxWidth: 580,
              }}
            >
              Este es el pulso de la vida académica: organiza conferencias,
              talleres y seminarios, y gestiona las inscripciones de estudiantes
              y docentes en un solo lugar.
            </Typography>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.2}
              sx={{ mt: 2.6 }}
            >
              <Button
                component={RouterLink}
                to="/eventos/nuevo"
                variant="contained"
                size="large"
                startIcon={<AddRoundedIcon />}
                sx={{
                  backgroundColor: "#FFFFFF",
                  color: TOKENS.primary,
                  "&:hover": { backgroundColor: "#EEF4FC" },
                }}
              >
                Registrar evento
              </Button>
              <Button
                component={RouterLink}
                to="/eventos"
                variant="outlined"
                size="large"
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{
                  color: "#FFFFFF",
                  borderColor: "rgba(255,255,255,0.35)",
                  "&:hover": {
                    borderColor: "rgba(255,255,255,0.7)",
                    backgroundColor: "rgba(255,255,255,0.08)",
                  },
                }}
              >
                Explorar agenda
              </Button>
            </Stack>
          </Box>

          <Box
            sx={{
              width: { xs: "100%", lg: 356 },
              flexShrink: 0,
              p: { xs: 2, sm: 2.4 },
              borderRadius: "16px",
              backgroundColor: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.16)",
              backdropFilter: "blur(12px)",
            }}
          >
            <Stack
              direction="row"
              spacing={0.8}
              alignItems="center"
              sx={{ mb: 1.4 }}
            >
              <CalendarMonthRoundedIcon
                sx={{ fontSize: 16, color: TOKENS.accent }}
              />
              <Typography
                sx={{
                  fontSize: 10.5,
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  color: "rgba(255,255,255,0.75)",
                }}
              >
                PRÓXIMO EVENTO
              </Typography>
            </Stack>

            {nextEvent ? (
              <>
                <Stack direction="row" spacing={1.4} alignItems="center">
                  <Box
                    sx={{
                      minWidth: 54,
                      py: 1,
                      borderRadius: "12px",
                      textAlign: "center",
                      backgroundColor: "rgba(255,255,255,0.94)",
                      color: TOKENS.primary,
                    }}
                  >
                    <Typography
                      sx={{ fontSize: 20, fontWeight: 800, lineHeight: 1 }}
                    >
                      {nextEventBadge.day}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: 10,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                      }}
                    >
                      {nextEventBadge.month}
                    </Typography>
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      sx={{
                        fontSize: 14,
                        fontWeight: 700,
                        lineHeight: 1.35,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {nextEvent.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: 11.5,
                        color: "rgba(255,255,255,0.62)",
                        mt: 0.4,
                      }}
                    >
                      {formatDateTimeLong(nextEvent.date, nextEvent.time)}
                    </Typography>
                  </Box>
                </Stack>
                <Button
                  component={RouterLink}
                  to={`/eventos/${nextEvent.id}`}
                  size="small"
                  endIcon={<ArrowForwardRoundedIcon />}
                  sx={{
                    mt: 1.8,
                    color: "rgba(255,255,255,0.88)",
                    px: 0,
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "#FFFFFF",
                    },
                  }}
                >
                  Ver detalle del evento
                </Button>
              </>
            ) : (
              <>
                <Typography sx={{ fontSize: 13.5, fontWeight: 600, mb: 0.5 }}>
                  Sin eventos próximos
                </Typography>
                <Typography
                  sx={{
                    fontSize: 11.5,
                    color: "rgba(255,255,255,0.62)",
                    lineHeight: 1.6,
                  }}
                >
                  Crea un nuevo evento para comenzar a llenar la agenda
                  académica.
                </Typography>
              </>
            )}
          </Box>
        </Box>
      </Paper>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
          gap: { xs: 1.5, sm: 2 },
          mb: 3,
        }}
      >
        <StatCard
          icon={<EventRoundedIcon />}
          label="Eventos programados"
          value={events.length}
          helper={`${upcomingEvents.length} eventos próximos en la agenda`}
          color="#17427A"
          background="#E9F1FB"
        />
        <StatCard
          icon={<HowToRegRoundedIcon />}
          label="Inscripciones registradas"
          value={enrollments.length}
          helper="Inscripciones vigentes en todos los eventos"
          color="#0F766E"
          background="#E6F6F1"
        />
        <StatCard
          icon={<GroupsRoundedIcon />}
          label="Participantes activos"
          value={participants.length}
          helper={`${students} estudiantes · ${teachers} docentes`}
          color="#6D28D9"
          background="#F2ECFE"
        />
        <StatCard
          icon={<EventSeatRoundedIcon />}
          label="Cupos disponibles"
          value={availableSeats}
          helper="Suma de vacantes en la programación actual"
          color="#B45309"
          background="#FEF3E2"
        />
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 1.9fr) minmax(300px, 1fr)",
          },
          gap: 2.5,
          alignItems: "start",
        }}
      >
        <UpcomingEvents
          events={upcomingEvents}
          getEnrollmentCount={getEnrollmentCount}
        />
        <Stack spacing={2.5}>
          <TypeBreakdown events={events} />
          <QuickActions />
        </Stack>
      </Box>
    </Box>
  );
};

export default DashboardPage;
