type CoverSize = "cover_small" | "cover_small_2x" | "cover_big" | "cover_big_2x";

const coverPreset = /^(https:\/\/images\.igdb\.com\/igdb\/image\/upload\/)t_cover_(?:small|big)(?:_2x)?\//;

export function igdbCoverImageProps(url: string, size: CoverSize) {
  return {
    src: url.replace(coverPreset, `$1t_${size}/`),
    unoptimized: coverPreset.test(url),
  };
}
