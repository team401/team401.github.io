import { Card, Grid, Link, Typography } from "@mui/material";
import type { PropsWithChildren, ReactNode } from "react";

import RespImage from "./RespImage";

export function ContentCard({
  children,
  title,
}: PropsWithChildren<{ title: ReactNode }>) {
  return (
    <Card sx={{ mb: 3, p: 2, mx: 0 }}>
      <Typography
        variant="h4"
        align="left"
        component="h1"
        sx={{
          color: "text.secondary",
          textAlign: "center",
          paddingBottom: 1
        }}>
        {title}
      </Typography>
      {children}
    </Card>
  );
}

export function ContentCardLead(props: PropsWithChildren<unknown>) {
  return (
    <Typography
      variant="h5"
      align="left"
      component="div"
      sx={{
        color: "text.secondary",
        "& p": { m: 0, font: "inherit" },
        "& p + p": { mt: 2 }
      }}>
      {props.children}
    </Typography>
  );
}

export function ContentCardGrid({
  children,
  padded = false,
}: PropsWithChildren<{ padded?: boolean }>) {
  return (
    <Grid container sx={{ pt: padded ? 1 : 0 }} size={12}>
      {children}
    </Grid>
  );
}

export function ContentCardGridItem({
  children,
  title,
}: PropsWithChildren<{ title: ReactNode }>) {
  return (
    <Grid
      container
      size={{
        md: 6,
        sm: 12,
        xs: 12
      }}>
      <Grid
        container
        sx={{
          justifyItems: "start",
          justifyContent: "start",
          flexDirection: "column",
          m: 1,
          p: 1
        }}>
        <Typography variant="h5" align="left" component="h1" color="primary">
          {title}
        </Typography>
        <Typography
          variant="h6"
          align="left"
          component="div"
          sx={{
            color: "text.secondary",
            "& p": { m: 0, font: "inherit" },
            "& p + p": { mt: 2 }
          }}>
          {children}
        </Typography>
      </Grid>
    </Grid>
  );
}

export function Resource({
  children,
  img,
  link,
  loading,
  title,
}: PropsWithChildren<{
  img?: string;
  link: string;
  loading?: "eager" | "lazy";
  title: ReactNode;
}>) {
  return (
    <Grid
      size={{
        md: 6,
        xs: 12
      }}
      sx={{ minWidth: 0, p: 2 }}
    >
      <Link href={link} target="_blank" sx={{ display: "block" }}>
        <Typography variant="h5" align="left" component="h1">
          {title}
        </Typography>
      </Link>
      <Typography
        variant="h6"
        align="left"
        component="div"
        sx={{
          color: "text.secondary",
          overflowWrap: "anywhere",
          "& p": { m: 0, font: "inherit" },
          "& p + p": { mt: 2 }
        }}>
        {children}
      </Typography>
      {img && (
        <Link
          href={link}
          target="_blank"
          sx={{ display: "block", width: "100%", mt: 1 }}
        >
          <RespImage src={img} loading={loading} sizes="(max-width: 900px) 100vw, 50vw" />
        </Link>
      )}
    </Grid>
  );
}
