// import { useState } from 'react';
import {faCircleXmark} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {Button, Popover} from "antd";
import "antd/dist/antd.css";
import React, {useEffect, useState} from "react";
import styles from "../styles/Home.module.css";
import Movie from "./Movie";

function Home() {
  const [likedMovies, setLikedMovies] = useState([]);
  const [listDiscoverMovies, setListDiscoverMovies] = useState([]);

  // Liked movies (inverse data flow)
  const updateLikedMovies = (movieTitle) => {
    if (likedMovies.find((movie) => movie === movieTitle)) {
      setLikedMovies(likedMovies.filter((movie) => movie !== movieTitle));
    } else {
      setLikedMovies([...likedMovies, movieTitle]);
    }
  };

  const likedMoviesPopover = likedMovies.map((data, i) => {
    return (
      <div key={i} className={styles.likedMoviesContainer}>
        <span className="likedMovie">{data}</span>
        <FontAwesomeIcon icon={faCircleXmark} onClick={() => updateLikedMovies(data)} className={styles.crossIcon} />
      </div>
    );
  });

  const popoverContent = <div className={styles.popoverContent}>{likedMoviesPopover}</div>;

  // Grâce à la mécanique du hook d’effet, faites une requête vers le backend webservice afin de remplacer le tableau d’objet moviesData par les données renvoyées par l’API.
  useEffect(() => {
    fetch("https://mymoviz-back-eight.vercel.app/movies")
      .then((response) => response.json())
      .then((data) => {
        // TODO initialisé table + push inside
        console.log(data);
        const movieFetch = [];
        // pousser data.movies.results
        // console.log(data.movies.results);
        for (let movie of data.movies) {
          movieFetch.push(movie);
        }
        // console.log("movieFetch", movieFetch);
        setListDiscoverMovies(movieFetch);
      });
    // for (let movie of listDiscoverMovies.movies.results) {
    //   console.log(movie);
    // }
  }, []);
  // console.log(listDiscoverMovies);

  const moviesData = [];
  for (let movie of listDiscoverMovies) {
    // console.log(movie);
    const title = movie.title;
    const poster = "https://image.tmdb.org/t/p/original" + movie.poster_path;
    const voteAverage = movie.vote_average;
    const voteCount = movie.vote_count;
    let overview = movie.overview;
    if (overview.length > 250) {
      overview = overview.slice(0, 247) + "...";
    }
    moviesData.push({title, poster, voteAverage, voteCount, overview});
  }

  const movies = moviesData.map((data, i) => {
    const isLiked = likedMovies.some((movie) => movie === data.title);
    return <Movie key={i} updateLikedMovies={updateLikedMovies} isLiked={isLiked} title={data.title} overview={data.overview} poster={data.poster} voteAverage={data.voteAverage} voteCount={data.voteCount} />;
  });

  return (
    <div className={styles.main}>
      <div className={styles.header}>
        <div className={styles.logocontainer}>
          <img src="logo.png" alt="Logo" />
          <img className={styles.logo} src="logoletter.png" alt="Letter logo" />
        </div>
        <Popover title="Liked movies" content={popoverContent} className={styles.popover} trigger="click">
          <Button>♥ {likedMovies.length} movie(s)</Button>
        </Popover>
      </div>
      <div className={styles.title}>LAST RELEASES</div>
      <div className={styles.moviesContainer}>{movies}</div>
    </div>
  );
}

export default Home;
