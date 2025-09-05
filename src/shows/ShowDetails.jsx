import "./shows.css";
import { useState } from "react";
import EpisodeDetails from "../episodes/EpisodeDetails";
import EpisodeList from "../episodes/EpisodeList";

/** Allows users to browse through the episodes of the given show */
export default function ShowDetails({show}) {
  const [selectedEpisode, setSelectedEpisode] = useState();

  if (!show) {
    return(
      <section>
        <p>Select an episode to learn more.</p>
      </section>
    )
  }
  return (<div className="show-details">
    <EpisodeList name={show.name} episodes={show.episodes} selectedEpisode={selectedEpisode} setSelectedEpisode={setSelectedEpisode}/>
    <EpisodeDetails episode={selectedEpisode} />
  </div>);
}
