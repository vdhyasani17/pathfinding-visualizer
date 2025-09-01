import { useRef } from "react"
import { Grid } from "./components/Grid.tsx"
import { PathfindingProvider } from "./context/PathfindingContext.tsx"
import { SpeedProvider } from "./context/SpeedContext.tsx"
import { TileProvider } from "./context/TileContext.tsx"
import { Nav } from "./components/Nav.tsx"
import { GenerateNewMaze } from "./components/GenerateNewMaze.tsx"
import { SpeedRange } from "./components/SpeedRange.tsx"
import { PlayButton } from "./components/PlayButton.tsx"

function App() {
  const isVisualizationRunningRef = useRef(false)

  return (
    <div>
      <PathfindingProvider>
        <TileProvider>
          <SpeedProvider>
            <div className="h-screen w-screen flex flex-col">
              <Nav />
              <div className="flex flex-col items-center justify-center flex-1">
                <div className="gap-4 mx-auto items-center">
                  <div className="flex justify-between mb-4 items-center">
                    <div className="space-x-4">
                      <GenerateNewMaze />
                      <PlayButton />
                    </div>
                    <SpeedRange />
                  </div>
                  <Grid isVisualizationRunningRef={isVisualizationRunningRef} />
                </div>
              </div>
            </div>
          </SpeedProvider>
        </TileProvider>
      </PathfindingProvider>
    </div>
  )
}

export default App
