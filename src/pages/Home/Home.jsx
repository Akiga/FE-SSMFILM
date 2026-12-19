import { useEffect, useState } from "react";
import { Film, Tv, Sparkles, Clapperboard } from "lucide-react";
import { getHome } from "../../services/movieService";

import HeroBanner from "../../components/movie/HeroBanner";
import TopicCard from "../../components/movie/TopicCard";
import MovieSection from "../../components/movie/MovieSection";

const topics = [
  {
    title: "Phim lẻ",
    subtitle: "Điện ảnh đặc sắc",
    to: "/list/phim-le",
    icon: Film,
    tone: "#e5b95c",
  },
  {
    title: "Phim bộ",
    subtitle: "Series dài tập",
    to: "/list/phim-bo",
    icon: Tv,
    tone: "#f43f5e",
  },
  {
    title: "Hoạt hình",
    subtitle: "Anime & 3D",
    to: "/list/hoat-hinh",
    icon: Sparkles,
    tone: "#93c5fd",
  },
  {
    title: "TV Shows",
    subtitle: "Giải trí tổng hợp",
    to: "/list/tv-shows",
    icon: Clapperboard,
    tone: "#a7f3d0",
  },
];

function Home() {
  const [movies, setMovies] = useState(null);
  const [phimLe, setPhimLe] = useState([]);
  const [phimBo, setPhimBo] = useState([]);
  const [hoatHinh, setHoatHinh] = useState([]);
  const [tvShows, setTvShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const data = await getHome();
        setMovies(data.movies);
        setPhimLe(data.phimLe);
        setPhimBo(data.phimBo);
        setHoatHinh(data.hoatHinh);
        setTvShows(data.tvShows);
      } catch (error) {
        console.error("Error fetching home data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  const latestItems = movies?.items || [];

  return (
    <>
      <HeroBanner featuredMovies={latestItems} />

      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-2 pt-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic) => (
            <TopicCard key={topic.title} topic={topic} />
          ))}
        </div>
      </section>

      <MovieSection
        title="Phim mới cập nhật"
        subtitle="Tuyển chọn những tác phẩm vừa ra mắt"
        movies={latestItems.slice(0, 12)}
        link="/list"
        loading={loading}
      />
      <MovieSection
        title="Phim lẻ đặc sắc"
        movies={phimLe?.data?.items || []}
        link="/list/phim-le"
        loading={loading}
      />
      <MovieSection
        title="Phim bộ đang chiếu"
        movies={phimBo?.data?.items || []}
        link="/list/phim-bo"
        loading={loading}
      />
      <MovieSection
        title="Hoạt hình & Anime"
        movies={hoatHinh?.data?.items || []}
        link="/list/hoat-hinh"
        loading={loading}
      />
      <MovieSection
        title="TV Shows"
        movies={tvShows?.data?.items || []}
        link="/list/tv-shows"
        loading={loading}
      />
    </>
  );
}

export default Home;
