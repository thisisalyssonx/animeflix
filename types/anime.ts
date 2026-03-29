export interface Anime {
  _id: string;
  title: string;
  image: string;
  thumb: string;
  genres?: string[];
  status?: string;
  type?: string;
}

export type FetchAnimesResponse = {
  data?: Anime[];
  message?: string;
};
