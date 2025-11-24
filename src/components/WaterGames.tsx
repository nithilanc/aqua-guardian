import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Waves, Droplet, Trophy, RotateCcw } from "lucide-react";

const WaterGames = () => {
  const [balloonGame, setBalloonGame] = useState({ score: 0, active: false, clicks: 0 });
  const [memoryGame, setMemoryGame] = useState({ score: 0, active: false, flipped: [], matched: [] });
  const [cards, setCards] = useState(generateCards());

  function generateCards() {
    const icons = ['💧', '🌊', '💦', '🚿', '🏊', '⛲', '🌧️', '☔'];
    const pairs = [...icons, ...icons];
    return pairs.sort(() => Math.random() - 0.5).map((icon, i) => ({ id: i, icon, flipped: false }));
  }

  const startBalloonGame = () => {
    setBalloonGame({ score: 0, active: true, clicks: 0 });
  };

  const catchBalloon = () => {
    if (balloonGame.active && balloonGame.clicks < 10) {
      const newClicks = balloonGame.clicks + 1;
      const points = Math.floor(Math.random() * 10) + 5;
      setBalloonGame({ 
        score: balloonGame.score + points, 
        active: newClicks < 10, 
        clicks: newClicks 
      });
    }
  };

  const startMemoryGame = () => {
    setMemoryGame({ score: 0, active: true, flipped: [], matched: [] });
    setCards(generateCards());
  };

  const flipCard = (id: number) => {
    if (!memoryGame.active || memoryGame.flipped.length >= 2 || memoryGame.flipped.includes(id) || memoryGame.matched.includes(id)) return;

    const newFlipped = [...memoryGame.flipped, id];
    setMemoryGame({ ...memoryGame, flipped: newFlipped });

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      const firstCard = cards.find(c => c.id === first);
      const secondCard = cards.find(c => c.id === second);

      if (firstCard?.icon === secondCard?.icon) {
        setTimeout(() => {
          setMemoryGame({
            score: memoryGame.score + 10,
            active: memoryGame.matched.length + 2 < cards.length,
            flipped: [],
            matched: [...memoryGame.matched, first, second]
          });
        }, 500);
      } else {
        setTimeout(() => {
          setMemoryGame({ ...memoryGame, flipped: [] });
        }, 1000);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Waves className="h-6 w-6 text-primary" />
        <h2 className="text-2xl font-bold text-foreground">Water Games & Activities</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Balloon Catch Game */}
        <Card className="p-6 bg-gradient-to-br from-primary/10 to-secondary/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Droplet className="h-5 w-5 text-primary" />
              <h3 className="text-xl font-semibold text-foreground">Water Balloon Catch</h3>
            </div>
            {balloonGame.score > 0 && (
              <Badge className="bg-primary text-primary-foreground">
                <Trophy className="h-3 w-3 mr-1" />
                {balloonGame.score}
              </Badge>
            )}
          </div>

          <p className="text-sm text-muted-foreground mb-4">
            Catch 10 water balloons as fast as you can! Each catch gives you random points.
          </p>

          {!balloonGame.active ? (
            <Button onClick={startBalloonGame} className="w-full" size="lg">
              Start Game
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Balloons: {balloonGame.clicks}/10</span>
                <span className="font-semibold text-foreground">Score: {balloonGame.score}</span>
              </div>
              <Button 
                onClick={catchBalloon} 
                className="w-full h-32 text-4xl"
                variant="secondary"
              >
                💧 Catch!
              </Button>
            </div>
          )}

          {!balloonGame.active && balloonGame.clicks === 10 && (
            <div className="mt-4 p-4 bg-success/10 border border-success/20 rounded-lg text-center">
              <p className="text-sm font-medium text-foreground">Game Over!</p>
              <p className="text-2xl font-bold text-success mt-1">{balloonGame.score} points</p>
            </div>
          )}
        </Card>

        {/* Memory Game */}
        <Card className="p-6 bg-gradient-to-br from-secondary/10 to-accent/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Waves className="h-5 w-5 text-secondary" />
              <h3 className="text-xl font-semibold text-foreground">Water Memory Match</h3>
            </div>
            {memoryGame.score > 0 && (
              <Badge className="bg-secondary text-secondary-foreground">
                <Trophy className="h-3 w-3 mr-1" />
                {memoryGame.score}
              </Badge>
            )}
          </div>

          <p className="text-sm text-muted-foreground mb-4">
            Match pairs of water-themed icons. Each match gives you 10 points!
          </p>

          {!memoryGame.active && memoryGame.matched.length === 0 ? (
            <Button onClick={startMemoryGame} className="w-full" size="lg">
              Start Game
            </Button>
          ) : (
            <>
              <div className="grid grid-cols-4 gap-2 mb-4">
                {cards.map((card) => {
                  const isFlipped = memoryGame.flipped.includes(card.id) || memoryGame.matched.includes(card.id);
                  return (
                    <button
                      key={card.id}
                      onClick={() => flipCard(card.id)}
                      className={`aspect-square rounded-lg font-bold text-2xl transition-all ${
                        isFlipped 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted hover:bg-muted/80'
                      }`}
                    >
                      {isFlipped ? card.icon : '?'}
                    </button>
                  );
                })}
              </div>
              
              {memoryGame.matched.length === cards.length && (
                <div className="p-4 bg-success/10 border border-success/20 rounded-lg text-center">
                  <p className="text-sm font-medium text-foreground">Congratulations!</p>
                  <p className="text-2xl font-bold text-success mt-1">{memoryGame.score} points</p>
                  <Button 
                    onClick={startMemoryGame} 
                    variant="outline" 
                    size="sm" 
                    className="mt-2"
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Play Again
                  </Button>
                </div>
              )}
            </>
          )}
        </Card>
      </div>
    </div>
  );
};

export default WaterGames;
