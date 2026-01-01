import { useAtom } from 'jotai';
import { activeCharacter } from '@/state/characterStore';

export default function CharacterSwitcher() {
    const [char, setChar] = useAtom(activeCharacter);

    return (
        <div className="character-switcher">
            <button
                onClick={() => setChar("ironman_mk42")}
                className={char === 'ironman_mk42' ? 'active' : ''}
            >
                MK-42
            </button>
            <button
                onClick={() => setChar("ironman_mk50")}
                className={char === 'ironman_mk50' ? 'active' : ''}
            >
                MK-50
            </button>
        </div>
    )
}
