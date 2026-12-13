# StyleMV

**StyleMV: Towards High-Quality Stylized Multi-View Image Generation**  
AAAI 2027 · Main Technical Track

Yibo Zhang\*, Boyang Sheng\*, Tianyu Dong, Bingyu Cao, Zhanyin Gao, Ye Wang, Yilin Wang, Tieru Wu, Rui Ma†

Jilin University · Shanghai Innovation Institute · Adobe  
\* Equal contribution · † Corresponding author

[Project page](https://yiboz2001.github.io/StyleMV/) · [Paper](https://yiboz2001.github.io/StyleMV/assets/StyleMV.pdf) · [Gallery](https://yiboz2001.github.io/StyleMV/#gallery)

StyleMV generates four views of an object from a style exemplar, a caption, and optionally a single content image. During data construction, rendered views guide the stylization of a complete four-view grid. During training, the same renders provide a structural reference for perceptual supervision.

## Resources

The project page presents both generation tasks, the paper, and the technical and media supplements. The website source is on the [project_page branch](https://github.com/yiboz2001/StyleMV/tree/project_page).

The model implementation, weights, and full StyleMV-300K training dataset are not included in this repository.

## Citation

```bibtex
@inproceedings{zhang2027stylemv,
  title     = {{StyleMV}: Towards High-Quality Stylized Multi-View Image Generation},
  author    = {Zhang, Yibo and Sheng, Boyang and Dong, Tianyu and Cao, Bingyu and
               Gao, Zhanyin and Wang, Ye and Wang, Yilin and Wu, Tieru and Ma, Rui},
  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence},
  year      = {2027}
}
```
