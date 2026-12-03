import { describe, expect, it } from "vitest";
import { igdbCoverImageProps } from "./cover-url";

describe("igdbCoverImageProps", () => {
  it("uses the requested IGDB preset for a saved cover", () => {
    expect(
      igdbCoverImageProps("https://images.igdb.com/igdb/image/upload/t_cover_big_2x/co1rs4.jpg", "cover_small_2x"),
    ).toEqual({
      src: "https://images.igdb.com/igdb/image/upload/t_cover_small_2x/co1rs4.jpg",
      unoptimized: true,
    });
  });

  it("keeps other hosts subject to Next.js image validation", () => {
    const src = "https://images.igdb.com.example.org/igdb/image/upload/t_cover_big_2x/co1rs4.jpg";
    expect(igdbCoverImageProps(src, "cover_small")).toEqual({ src, unoptimized: false });
  });
});
