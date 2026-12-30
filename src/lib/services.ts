import type { StaticImageData } from "next/image";
import bones from "@/photos/care-bones.jpg";
import brain from "@/photos/care-brain.jpg";
import ear from "@/photos/care-ear.jpg";
import eyes from "@/photos/care-eyes.jpg";
import lungs from "@/photos/care-lungs.jpg";
import mind from "@/photos/care-mind.jpg";
import skin from "@/photos/care-skin.jpg";
import stomach from "@/photos/care-stomach.jpg";
import teeth from "@/photos/care-teeth.jpg";
import child from "@/photos/child.jpg";
import heart from "@/photos/heart.jpg";
import newborn from "@/photos/hero-newborn.jpg";

// PLACEHOLDERS: keep only the services the hospital really offers.
// Each drawing is one stroke in a 400 x 270 box, joined to a heartbeat line on both sides.
export const services: {
  name: string;
  plain: string;
  image: StaticImageData;
  position?: string;
  line: string;
}[] = [
  {
    name: "Cardiology",
    image: heart,
    position: "50% 60%",
    plain: "Heart",
    line: "M0 230H30L44 196L62 262L76 230H200C150 190 95 150 95 100C95 60 125 40 152 40C178 40 194 58 200 78C206 58 222 40 248 40C275 40 305 60 305 100C305 150 250 190 200 230H400",
  },
  {
    name: "Neurology",
    image: brain,
    plain: "Brain and nerves",
    line: "M0 230H180C184 205 176 196 160 196C140 204 116 192 116 172C92 166 84 138 100 120C92 92 112 70 136 72C146 46 184 38 204 56C226 36 264 44 272 70C300 72 316 100 306 124C322 146 308 176 284 178C272 200 244 202 228 192C214 196 212 212 218 230H400",
  },
  {
    name: "Psychiatry",
    image: mind,
    plain: "Mind and mood",
    line: "M0 230H130C134 206 112 190 100 164C78 104 118 40 186 40C246 40 282 78 280 124C280 134 298 152 298 160C298 168 282 168 280 172C280 196 276 206 258 206C244 206 236 208 236 230H400",
  },
  {
    name: "Orthopaedics",
    image: bones,
    plain: "Bones and joints",
    line: "M0 230H168C150 230 140 216 144 202C148 188 166 182 180 190V96C166 104 146 98 142 82C138 64 154 48 172 52C184 54 194 62 200 74C206 62 216 54 228 52C246 48 262 64 258 82C254 98 234 104 220 96V190C234 182 252 188 256 202C260 216 250 230 232 230H400",
  },
  {
    name: "Paediatrics",
    image: child,
    plain: "Children",
    line: "M0 230H200C140 230 104 196 104 146C104 128 108 114 116 102C96 90 94 58 118 46C140 36 160 48 164 64C188 56 212 56 236 64C240 48 260 36 282 46C306 58 304 90 284 102C292 114 296 128 296 146C296 196 260 230 200 230H400",
  },
  {
    name: "Gynaecology",
    image: newborn,
    plain: "Women's health",
    line: "M0 230H184V180C184 156 152 140 146 108C142 92 124 88 108 96C92 104 88 126 100 136C114 146 130 132 122 118C112 92 136 66 160 72C186 78 214 78 240 72C264 66 288 92 278 118C270 132 286 146 300 136C312 126 308 104 292 96C276 88 258 92 254 108C248 140 216 156 216 180V230H400",
  },
  {
    name: "Dermatology",
    image: skin,
    plain: "Skin",
    line: "M0 230H150C150 200 120 180 106 150C98 134 118 124 130 138L148 160V76C148 58 172 58 172 76V130V56C172 38 196 38 196 56V128V62C196 44 220 44 220 62V132V84C220 66 244 66 244 84V170C244 200 236 210 236 230H400",
  },
  {
    name: "ENT",
    image: ear,
    position: "24% 50%",
    plain: "Ear, nose and throat",
    line: "M0 230H196C160 230 166 196 156 176C140 152 126 132 126 104C126 64 158 40 196 40C238 40 268 68 268 106C268 146 232 152 226 184C222 212 214 230 196 230H400",
  },
  {
    name: "Ophthalmology",
    image: eyes,
    plain: "Eyes",
    line: "M0 230H50C80 230 70 150 96 150C130 96 164 78 200 78C236 78 270 96 304 150C270 204 236 222 200 222C164 222 130 204 96 150C130 96 164 78 200 78C236 78 270 96 304 150C330 150 320 230 350 230H400",
  },
  {
    name: "Dentistry",
    image: teeth,
    position: "50% 12%",
    plain: "Teeth and gums",
    line: "M0 230H152C132 230 138 176 122 142C104 104 108 52 150 48C174 46 184 60 200 60C216 60 226 46 250 48C292 52 296 104 278 142C262 176 268 230 248 230H400",
  },
  {
    name: "Pulmonology",
    image: lungs,
    plain: "Lungs",
    line: "M0 230H110C84 230 86 200 90 176C98 120 128 74 156 74C176 74 186 88 186 104V34H214V104C214 88 224 74 244 74C272 74 302 120 310 176C314 200 316 230 290 230H400",
  },
  {
    name: "Gastroenterology",
    image: stomach,
    plain: "Stomach and gut",
    line: "M0 230H96C96 196 112 180 138 186C168 194 176 160 172 128C168 96 176 72 176 36H208C208 56 206 66 214 70C262 60 296 92 292 142C288 200 240 230 190 222C160 216 140 214 138 230H400",
  },
];
