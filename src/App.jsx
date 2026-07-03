import { useState } from "react";
import { Dialog, DialogContent, Avatar, Typography, Box } from "@mui/material";
import { motion } from "framer-motion";

export default function App() {
  const [selectedPerson, setSelectedPerson] = useState(null);

  const wishes = [
    {
      avatarPath: "/avatars/jonathan.jpg",
      name: "Jonathan Nguyen",
      message:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      top: "25%",
      left: "15%",
    },
    {
      avatarPath: "/avatars/john.jpg",
      name: "John Smith",
      message:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam.",
      top: "55%",
      left: "70%",
    },
    {
      avatarPath: "/avatars/linda.jpg",
      name: "Linda Tran",
      message:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit.",
      top: "70%",
      left: "25%",
    },
    {
      avatarPath: "/avatars/ann.jpg",
      name: "Sarah Wong",
      message:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Excepteur sint occaecat cupidatat non proident.",
      top: "18%",
      left: "75%",
    },
    {
      avatarPath: "/avatars/john.jpg",
      name: "Michael Lee",
      message:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis nostrud exercitation ullamco.",
      top: "40%",
      left: "50%",
    },
  ];

  return (
    <>
      <Box
        sx={{
          width: "100vw",
          height: "100vh",
          overflow: "hidden",
          position: "relative",
          background: `
            radial-gradient(circle at top,
            #ffe0f2 0%,
            #fff5fa 40%,
            #ffffff 100%)
          `,
        }}
      >
        {/* Header */}
        <Box
          sx={{
            position: "absolute",
            top: 30,
            width: "100%",
            textAlign: "center",
            zIndex: 10,
            px: 2,
          }}
        >
          <Typography
            variant="h3"
            fontWeight="bold"
            sx={{
              fontSize: {
                xs: "2rem",
                md: "4rem",
              },
            }}
          >
            Ann Duong ❤️
          </Typography>

          <Typography
            sx={{
              mt: 1,
              color: "#666",
            }}
          >
            Tap on a memory to read a message
          </Typography>
        </Box>

        {/* Background blobs */}
        <Box
          sx={{
            position: "absolute",
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(255,192,203,.12)",
            top: -100,
            left: -80,
            filter: "blur(20px)",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 250,
            height: 250,
            borderRadius: "50%",
            background: "rgba(255,182,193,.15)",
            bottom: -80,
            right: -50,
            filter: "blur(20px)",
          }}
        />

        {/* Avatar Bubbles */}
        {wishes.map((person, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.12, transition: { type: "spring", stiffness: 300 } }}
            whileTap={{ scale: 0.98 }}
            animate={{ y: -12, x: [0, 6, 0] }}
            transition={{
              y: {
                type: "spring",
                stiffness: 40,
                damping: 12,
                repeat: Infinity,
                repeatType: "reverse",
                delay: index * 0.18 + Math.random() * 0.6,
              },
              x: {
                duration: 6 + Math.random() * 3,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
                delay: Math.random() * 0.5,
              },
            }}
            style={{
              position: "absolute",
              top: person.top,
              left: person.left,
              transform: "translate(-50%, -50%)",
              cursor: "pointer",
              zIndex: 2,
            }}
            onClick={() => setSelectedPerson(person)}
          >
            <Avatar
              src={person.avatarPath}
              alt={person.name}
              sx={{
                width: { xs: 75, md: 120 },
                height: { xs: 75, md: 120 },
                boxShadow: 3,
              }}
            />
          </motion.div>
        ))}
      </Box>

      {/* Modal */}
      <Dialog open={Boolean(selectedPerson)} onClose={() => setSelectedPerson(null)} maxWidth="sm" fullWidth>
        {selectedPerson && (
          <DialogContent
            sx={{
              p: 5,
              textAlign: "center",
              backdropFilter: "blur(20px)",
              background: "linear-gradient(to bottom, #ffffff, #fff8fb)",
            }}
          >
            <Avatar src={selectedPerson.avatarPath} alt={selectedPerson.name} sx={{ mx: "auto", width: 120, height: 120 }} />

            <Typography variant="h5" fontWeight="bold" sx={{ mt: 2 }}>
              {selectedPerson.name}
            </Typography>

            <Typography sx={{ mt: 3, lineHeight: 2, color: "#444" }}>{selectedPerson.message}</Typography>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}