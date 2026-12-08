import { ref, watch } from 'vue'

export function useLocalStorage<T>(key: string, defaultValue: T) {
    const saved = localStorage.getItem(key)

    const localData = ref<T>(saved ? JSON.parse(saved) : defaultValue)

    watch(
        localData,
        (newValue) => {
            localStorage.setItem(key, JSON.stringify(newValue))
        },{ deep: true }
    )

    return localData
}
