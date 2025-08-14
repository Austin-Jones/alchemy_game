
import React from 'react';

const UPGRADE_OPTIONS = [
  { id: 'bakery', name: 'Village Bakery', cost: 20, effect: '+5 Happiness' },
  { id: 'windmill', name: 'Magic Windmill', cost: 30, effect: '+2 Magic/day' },
  { id: 'guild', name: `Enchanter's Guild`, cost: 50, effect: 'Reveal new combo chance' },
  { id: 'caravan', name: 'Caravan Route', cost: 40, effect: '2x Essence for 5 fusions' },
  { id: 'temple', name: 'Temple of Light', cost: 80, effect: 'Blessed fusion visuals' }
];

function KingdomPanel({ essence, setEssence, upgrades, setUpgrades }) {
  const handlePurchase = (id, cost) => {
    if (essence >= cost && !upgrades.includes(id)) {
      setEssence(essence - cost);
      setUpgrades([...upgrades, id]);
    }
  };

  return (
    <div className="kingdom-panel">
      <h2>Your Kingdom</h2>
      <div className="upgrade-list">
        {UPGRADE_OPTIONS.map(({ id, name, cost, effect }) => (
          <div key={id} className="upgrade">
            <h4>{name}</h4>
            <p>{effect}</p>
            <button
              disabled={essence < cost || upgrades.includes(id)}
              onClick={() => handlePurchase(id, cost)}
            >
              {upgrades.includes(id) ? 'Purchased' : `Buy for ${cost} Essence`}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default KingdomPanel;
