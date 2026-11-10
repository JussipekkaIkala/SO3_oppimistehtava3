//This component defines reusable component used in Headings

import { Typography } from "@mui/material";

interface HeadingProps {
  // HeadingProps defines, which values the component inputs
  children: string; // children includes the title text
  scale: "small" | "large"; // Scale denotes the size of the title text.
}

const Heading = ({ children, scale }: HeadingProps) => {
  return (
    <>
      {scale === "small" && (
        <Typography variant="h6" sx={{ mb: 3 }}>
          {children}
        </Typography>
      )}
      {scale === "large" && (
        <Typography variant="h5" sx={{ mb: 3 }}>
          {children}
        </Typography>
      )}
    </>
  );
};

// Heading function takes children and scale as parametres, checks whether scale-value is either "small" or "large", and sets the corresponding formatting.
// h5 or h6 are both font sizes
//mb: denotes the size of the bottom margin

export default Heading;
