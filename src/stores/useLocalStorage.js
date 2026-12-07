import { ref, watch } from 'vue'

export function useLocalStorage(key, defaultValue) {
    const saved = localStorage.getItem(key)

    const localData = ref(saved ? JSON.parse(saved) : defaultValue)

    watch(
        localData,
        (newValue) => {
            localStorage.setItem(key, JSON.stringify(newValue))
        },{ deep: true }
    )

    return localData
}
