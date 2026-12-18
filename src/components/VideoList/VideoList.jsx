import"./VideoList.css"

export const VideoList = ({videos, onSelect}) => {
    return (
        <ul className="list">
            {videos.map(video => 
                <li key={video.id} onClick={() => onSelect(video.link)} className="item">
                    {video.link}
                </li>
            )}
        </ul>
    )
}