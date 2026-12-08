
from datasets import load_dataset, Audio

print("Loading DFBench Speech25...")

ds = load_dataset(
    "DFBench/DFBench_Speech25",
    decode=False
)

print("\nDataset loaded successfully!")
print(ds)

print("\nColumns:")
print(ds["train"].column_names)

print("\nFirst sample:")
print(ds["train"][0])

# Display audio column information
print("\nAudio column:")
print(ds["train"].features)
