# ANSI Art Studio

Convert any image into colorful ASCII art rendered directly in your terminal.

## Installation

```bash
npm install
sudo npm link
```

## Usage

```bash
pixelate <image> [options]
```

### Arguments

| Argument | Description |
|----------|-------------|
| `image`  | Path to the image file (jpg, png, etc.) |

### Options

| Flag | Description | Default |
|------|-------------|---------|
| `--boost <number>` | Brightness multiplier | `1.0` |

## Examples

Basic usage:
```bash
pixelate images/photo.jpg
```

Brighten a dark image:
```bash
pixelate images/photo.jpg --boost 1.5
```

Crank it up:
```bash
pixelate images/photo.jpg --boost 2.5
```

Darken a bright image:
```bash
pixelate images/photo.jpg --boost 0.6
```

## Output

The rendered art is printed to the terminal and also saved to `output.txt` in your current directory. Because the file contains ANSI color codes, you can replay it any time with:

```bash
cat output.txt
```
