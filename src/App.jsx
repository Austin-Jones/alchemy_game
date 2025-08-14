import { useEffect, useState } from 'react';
import { combinations, quests } from './elements';
import './index.css';
import KingdomPanel from './components/KingdomPanel';
import EssenceFloats from './components/EssenceFloats';
const START_ELEMENTS = ['fire', 'water', 'earth', 'air'];
const RARE_ELEMENTS = new Set([
  'diamond', 'android', 'ensouled machine', 'archmage protocol',
  'astral ritual', 'ascension', 'kingdom', 'mana reactor'
]);
function App() {
  const [elements, setElements] = useState(() => {
    const saved = localStorage.getItem('elements');
    return saved ? JSON.parse(saved) : START_ELEMENTS;
  });

  const [essence, setEssence] = useState(() => {
    const saved = localStorage.getItem('essence');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [fusion, setFusion] = useState([]);
  const [message, setMessage] = useState('');
  const [draggedElement, setDraggedElement] = useState(null);
  const [isTouchMode, setIsTouchMode] = useState(false);
  const [mergeFlash, setMergeFlash] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showKingdom, setShowKingdom] = useState(false);
  const [essenceFloats, setEssenceFloats] = useState([]);
  const [muted, setMuted] = useState(false);
const mergeSfx = new Audio('/sfx/merge.ogg'); // normal merge
const rareSfx = new Audio('/sfx/rare.ogg');   // rare merge
const error = new Audio('/sfx/error.ogg');     // error sound
// Optional volume control
mergeSfx.volume = 0.6;
rareSfx.volume = 0.7;

  const [upgrades, setUpgrades] = useState(() => {
    const saved = localStorage.getItem('kingdomUpgrades');
    return saved ? JSON.parse(saved) : [];
  });

  const [questPath, setQuestPath] = useState(() => {
    const saved = localStorage.getItem('questPath');
    return saved ? JSON.parse(saved) : 'intro';
  });
  const [currentQuestIndex, setCurrentQuestIndex] = useState(() => {
    const saved = localStorage.getItem('questIndex');
    return saved ? parseInt(saved, 10) : 0;
  });

const spawnEssence = (amount = 5) => {
  const id = Math.random().toString(36).slice(2);
  const dx = (Math.random() * 40) - 20; // -20px .. 20px horizontal drift
  setEssenceFloats(f => [...f, { id, amount, dx }]);
  setTimeout(() => {
    setEssenceFloats(f => f.filter(x => x.id !== id));
  }, 900); // matches CSS animation duration
};
  const currentQuest = quests[questPath][currentQuestIndex];

  // 🔥 helper to restart sparkle animation every time
  const triggerMergeFlash = () => {
    setMergeFlash(false);
    requestAnimationFrame(() => {
      setMergeFlash(true);
      setTimeout(() => setMergeFlash(false), 500); // match CSS animation
    });
  };

  useEffect(() => {
    if ('ontouchstart' in window) setIsTouchMode(true);
  }, []);

  useEffect(() => {
    localStorage.setItem('elements', JSON.stringify(elements));
  }, [elements]);

  useEffect(() => {
    localStorage.setItem('essence', essence);
  }, [essence]);

  useEffect(() => {
    localStorage.setItem('questIndex', currentQuestIndex);
    localStorage.setItem('questPath', JSON.stringify(questPath));
  }, [currentQuestIndex, questPath]);

  useEffect(() => {
    localStorage.setItem('kingdomUpgrades', JSON.stringify(upgrades));
  }, [upgrades]);

  useEffect(() => {
    if (currentQuest && elements.includes(currentQuest.target)) {
      setMessage(`Quest complete! ${currentQuest.reward}`);
      if (!currentQuest.choices) {
        setTimeout(() => {
          setCurrentQuestIndex((prev) =>
            Math.min(prev + 1, quests[questPath].length - 1)
          );
          setMessage('');
        }, 3000);
      }
    }
  }, [elements]);

  // ✅ fusion logic w/ sparkle fix
  useEffect(() => {
    if (fusion.length === 2) {
      const [a, b] = fusion;
      const combo = combinations.find(
        (c) =>
          c.inputs.includes(a) &&
          c.inputs.includes(b) &&
          a !== b
      );

      if (combo && !elements.includes(combo.result)) {
        setElements([...elements, combo.result]);
        setEssence((prev) => prev + 5);
        setMessage(`You created: ${combo.result}! (+5 Essence)`);
        triggerMergeFlash(); // restart sparkle every merge
        spawnEssence(5); 
        if (RARE_ELEMENTS.has(combo.result)) {
          rareSfx.currentTime = 0;
          rareSfx.play();
        } else {
          mergeSfx.currentTime = 0;
          mergeSfx.play();
        }
        setTimeout(() => {
          setFusion([]);
          setIsDragging(false);
          setMessage('');
        }, 650);
      } else {
        setMessage('No result...');
        error.currentTime = 0;
        error.play();
        setTimeout(() => {
          setFusion([]);
          setIsDragging(false);
          setMessage('');
        }, 700);
      }
    }
  }, [fusion]);

  const handleDrop = (element) => {
    if (fusion.length < 2 && !fusion.includes(element)) {
      setFusion((prev) => [...prev, element]);
      setIsDragging(fusion.length === 0);
    }
  };

  const handleClick = (element) => {
    if (isDragging && fusion.length === 1 && !fusion.includes(element)) {
      setFusion([fusion[0], element]);
      setIsDragging(false);
    }
  };

  const handleChoice = (path) => {
    setQuestPath(path);
    setCurrentQuestIndex(0);
    setMessage('You chose your path.');
  };

  const resetGame = () => {
    setElements(START_ELEMENTS);
    setEssence(0);
    setFusion([]);
    setMessage('');
    setCurrentQuestIndex(0);
    setQuestPath('intro');
    setUpgrades([]);
    localStorage.clear();
  };

  return (
    <div className="tome">
      <div className="tab-buttons">
        <button
          className={!showKingdom ? 'active' : ''}
          onClick={() => setShowKingdom(false)}
        >
          Tome
        </button>
        <button
          className={showKingdom ? 'active' : ''}
          onClick={() => setShowKingdom(true)}
        >
          Kingdom
        </button>
        <button className="reset" onClick={resetGame}>Reset Game</button>
      </div>

      {!showKingdom ? (
        <>
          <div className="page left">
            <h1 className="title">Tome of Elements</h1>
            <p><strong>Discovered:</strong> {elements.length}</p>
            <p><strong>Essence:</strong> {essence}</p>
            <div className="elements-list">
              {elements.map((el) => (
                <div
                  key={el}
                  className="element-tile"
                  draggable={!isTouchMode}
                  onDragStart={() => !isTouchMode && setDraggedElement(el)}
                  onClick={() => {
                    if (isTouchMode) {
                      if (fusion.length < 2 && !fusion.includes(el)) {
                        setFusion((prev) => [...prev, el]);
                        setIsDragging(fusion.length === 0);
                      }
                    } else {
                      handleClick(el);
                    }
                  }}
                >
                  {el}
                </div>
              ))}
            </div>
          </div>

          <div className="page right">
            <div
              className={`fusion-circle ${mergeFlash ? 'flash' : ''}`}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (draggedElement && fusion.length < 2 && !fusion.includes(draggedElement)) {
                  setFusion((prev) => [...prev, draggedElement]);
                  setIsDragging(fusion.length === 0);
                  setDraggedElement(null);
                }
              }}
            >
              <EssenceFloats items={essenceFloats} />
              <div className="fusion-target">
                {fusion.length === 0 && 'Drag or click elements to fuse'}
                <div className="fusion-items">
                  {fusion.map((el, index) => (
                    <div key={index} className="fusion-item">{el}</div>
                  ))}
                </div>
              </div>
            </div>

            <p className="message">{message}</p>
            <div className="quest">
              <h3>Quest</h3>
              <p>{currentQuest ? currentQuest.description : 'All quests complete!'}</p>
              {currentQuest?.choices && (
                <div className="choices">
                  {Object.entries(currentQuest.choices).map(([key, value]) => (
                    <button key={key} onClick={() => handleChoice(key)}>
                      {value}
                    </button>
                  ))}
                </div>
              )}
            </div>
             {fusion.length > 0 && (
              <button className="clear-btn" onClick={() => setFusion([])}>
                Clear Fusion
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="page kingdom-page">
          <KingdomPanel
            essence={essence}
            setEssence={setEssence}
            upgrades={upgrades}
            setUpgrades={setUpgrades}
          />
        </div>
      )}
    </div>
  );
}

export default App;
